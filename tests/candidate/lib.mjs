// Shared helpers for the AP05 candidate-side checks (P+/P0). Development-only; never shipped.
// The checker reads an extracted candidate package root (the directory that holds package.json
// and dist/). It must not import anything from this repository's src/ or dist/.
import { readFileSync, readdirSync, lstatSync, existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join, posix, relative, sep } from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const require = createRequire(import.meta.url);
export const acorn = require('acorn');
export const ts = require('typescript');

/**
 * Package-relative POSIX paths of every regular file of the shipped payload under root.
 * The top-level `node_modules/` is not payload: the runner attaches the pinned production
 * dependencies there so the runtime slots can load the package, and the tarball list and its
 * pre-pin check already show that the package itself ships no `node_modules/`.
 */
export function listFiles(root) {
  const out = [];
  const walk = dir => {
    for (const name of readdirSync(dir)) {
      if (dir === root && name === 'node_modules') continue;
      const full = join(dir, name);
      const st = lstatSync(full);
      if (st.isDirectory()) walk(full);
      else out.push(relative(root, full).split(sep).join('/'));
    }
  };
  walk(root);
  return out.sort();
}

export const read = (root, rel) => readFileSync(join(root, ...rel.split('/')), 'utf8');
export const exists = (root, rel) => existsSync(join(root, ...rel.split('/')));

/** Resolve a relative specifier from a package-relative importer; null for bare or builtin. */
export function resolveRelative(importer, spec) {
  if (!spec.startsWith('./') && !spec.startsWith('../') && !spec.startsWith('/')) return null;
  return posix.normalize(posix.join(posix.dirname(importer), spec));
}

/** Evaluate a string-valued expression built only from literals, `+` and expression-free templates. */
export function constantString(node) {
  if (!node) return undefined;
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) return node.quasis[0].value.cooked;
  if (node.type === 'BinaryExpression' && node.operator === '+') {
    const l = constantString(node.left), r = constantString(node.right);
    return l === undefined || r === undefined ? undefined : l + r;
  }
  return undefined;
}

/** Module edges of an ES module: static imports, re-exports and dynamic imports. */
export function moduleEdges(code) {
  const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module' });
  const consts = new Map();
  const edges = [];
  const each = (node, fn) => {
    if (!node || typeof node.type !== 'string') return;
    fn(node);
    for (const key of Object.keys(node)) {
      const v = node[key];
      if (Array.isArray(v)) v.forEach(c => each(c, fn));
      else if (v && typeof v === 'object' && typeof v.type === 'string') each(v, fn);
    }
  };
  // Constant string bindings, so `import(name)` through an alias is still resolved.
  each(ast, n => {
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier') {
      const s = constantString(n.init);
      if (s !== undefined) consts.set(n.id.name, s);
    }
  });
  each(ast, n => {
    if (n.type === 'ImportDeclaration') edges.push({ kind: 'static', spec: n.source.value, alias: false });
    else if ((n.type === 'ExportNamedDeclaration' || n.type === 'ExportAllDeclaration') && n.source)
      edges.push({ kind: 'reexport', spec: n.source.value, alias: false });
    else if (n.type === 'ImportExpression') {
      const direct = constantString(n.source);
      if (direct !== undefined) edges.push({ kind: 'dynamic', spec: direct, alias: false });
      else if (n.source.type === 'Identifier' && consts.has(n.source.name))
        edges.push({ kind: 'dynamic', spec: consts.get(n.source.name), alias: true });
      else edges.push({ kind: 'dynamic', spec: undefined, alias: false });
    }
  });
  return { ast, edges };
}

/** Resolve a specifier from a package-relative importer, including package.json `imports` aliases. */
export function resolveSpecifier(pkg, importer, spec) {
  if (spec.startsWith('#')) {
    let target = pkg.imports?.[spec];
    while (target && typeof target === 'object') target = target.node ?? target.import ?? target.default;
    return typeof target === 'string' ? { path: posix.normalize(target.replace(/^\.\//, '')), alias: true } : null;
  }
  const path = resolveRelative(importer, spec);
  return path === null ? null : { path, alias: false };
}

/** Module specifiers of a declaration file, including `import("…")` type references. */
export function declarationEdges(text) {
  const info = ts.preProcessFile(text, true, true);
  return info.importedFiles.map(f => f.fileName);
}

/** Source paths and embedded sources of a source map. */
export function mapContents(text) {
  const map = JSON.parse(text);
  return { sources: map.sources ?? [], contents: (map.sourcesContent ?? []).filter(s => typeof s === 'string') };
}

/** Import a module of the extracted candidate by package-relative path. */
export const importFrom = (root, rel) => import(pathToFileURL(join(root, ...rel.split('/'))).href);

/** Run a check body and turn any thrown error into the given reason code (message kept in checks). */
export async function probe(reasons, checks, key, code, fn) {
  try { checks[key] = (await fn()) ?? 'ok'; }
  catch (error) { reasons.push(code); checks[key] = { error: String(error?.message ?? error).slice(0, 500) }; }
}

/**
 * Run one of this repository's packaged-fixture scripts against the extracted candidate without
 * writing into the candidate: the fixture's `../../../dist/` imports are pointed at the candidate's
 * dist and the copy is run with the temporary directory as cwd (some fixtures set HOME to cwd) and an
 * empty environment.
 */
export function runAttachedFixture(root, fixtureName, expectedLine, timeout = 15000) {
  const src = readFileSync(new URL(`../review/fixtures/${fixtureName}`, import.meta.url), 'utf8');
  const distUrl = pathToFileURL(join(root, 'dist')).href + '/';
  const text = src.replaceAll("'../../../dist/", `'${distUrl}`).replaceAll('"../../../dist/', `"${distUrl}`);
  const dir = mkdtempSync(join(tmpdir(), 'candidate-fixture-'));
  const file = join(dir, fixtureName);
  writeFileSync(file, text);
  try {
    const r = spawnSync(process.execPath, [file], { cwd: dir, env: {}, encoding: 'utf8', timeout });
    const last = (r.stdout ?? '').trim().split('\n').pop();
    return { status: r.status, signal: r.signal, last, ok: r.status === 0 && last === expectedLine,
      stderr: (r.stderr ?? '').slice(-500) };
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

/** Uniform result object. verdict: pass | fail. */
export function result(slot, reasons, checks) {
  return { slot, verdict: reasons.length ? 'fail' : 'pass', reasons: [...new Set(reasons)].sort(), checks };
}
