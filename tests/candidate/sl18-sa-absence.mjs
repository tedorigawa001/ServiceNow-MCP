// AP5-SL18 (P0, PK02 SA): the remaining session module loads normally, and the old status-acceptance
// (SA) path is gone from it: no named/namespace/class surface, no module-level probe slot, no private
// runner, no registration in `static {}`, no re-export or other edge to the retired SA wrapper, no
// shipped module importing the SA accessor, and no wrapper JS/declaration/map in the payload. Reason
// codes follow AP5-MT13/15/17/19/21..24/29; `sa_accessor_import_edge` has no MT row.
// The retired wrapper is never imported (SP07: the old entry is not started); its deep resolution is
// judged from the payload alone and recorded separately from the reasons. That judgement assumes the
// package has no `exports` (then a deep path resolves iff the file exists); if `exports` is present
// the judgement is recorded as unknown instead.
import { listFiles, read, exists, resolveSpecifier, moduleEdges, declarationEdges, importFrom, probe, result } from './lib.mjs';

const SESSION = 'dist/servicenow/bounded-read';
const SAWRAP = 'dist/review/abort-scope-evidence-source-status-probe';
const ACCESSOR = 'takeStatusAcceptanceProbe';
const SA_NAMES = new Set([ACCESSOR, 'probeNewStatusAcceptance']);
const SLOT = 'statusProbe';
const RUNNER = 'runStatusAcceptanceProbe';
const SURFACE = /status_?acceptance/i;

const walk = (node, fn, parents = []) => {
  if (!node || typeof node.type !== 'string') return;
  fn(node, parents);
  const next = [...parents, node];
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach(c => walk(c, fn, next));
    else if (v && typeof v === 'object' && typeof v.type === 'string') walk(v, fn, next);
  }
};
const specName = s => s?.type === 'Literal' ? s.value : s?.name;

export async function check(root) {
  const reasons = [], checks = {};
  if (!exists(root, `${SESSION}.js`)) return result('SL18', ['required_session_missing'], checks);
  const pkg = JSON.parse(read(root, 'package.json'));
  const files = listFiles(root);

  // Retired wrapper in the payload (MT21..MT24) and its deep resolution (recorded, not a reason).
  for (const [suffix, code] of [['.js', 'sa_wrapper_js_present'], ['.d.ts', 'sa_wrapper_declaration_present'],
    ['.js.map', 'sa_wrapper_js_map_present'], ['.d.ts.map', 'sa_wrapper_declaration_map_present']]) {
    if (files.includes(SAWRAP + suffix)) reasons.push(code);
  }
  checks.package_exports = pkg.exports !== undefined;
  checks.wrapper_deep_resolution = checks.package_exports ? 'unknown_package_exports'
    : files.includes(`${SAWRAP}.js`) ? 'resolvable' : 'not_found';

  // Structure of the session module (MT13, MT15, MT17, MT19).
  const { ast } = moduleEdges(read(root, `${SESSION}.js`));
  const exported = new Set();
  walk(ast, (n, parents) => {
    if (n.type === 'ExportNamedDeclaration' && !n.source) {
      const d = n.declaration;
      if (d?.id?.name) exported.add(d.id.name);
      for (const v of d?.declarations ?? []) if (v.id?.name) exported.add(v.id.name);
      for (const s of n.specifiers ?? []) exported.add(specName(s.exported));
    }
    if (n.type === 'VariableDeclarator' && n.id?.name === SLOT && parents.at(-2)?.type === 'Program') reasons.push('sa_probe_slot_present');
    if (n.type === 'VariableDeclarator' && n.id?.name === SLOT && parents.at(-3)?.type === 'Program' && parents.at(-2)?.type === 'ExportNamedDeclaration') reasons.push('sa_probe_slot_present');
    if ((n.type === 'MethodDefinition' || n.type === 'PropertyDefinition') && n.key?.type === 'PrivateIdentifier' && n.key.name === RUNNER) reasons.push('sa_private_runner_retained');
    if (n.type === 'AssignmentExpression' && n.left?.type === 'Identifier' && n.left.name === SLOT && parents.some(p => p.type === 'StaticBlock')) reasons.push('sa_probe_registration_retained');
  });
  if (exported.has(ACCESSOR)) reasons.push('sa_named_export_present');
  checks.session_exports = [...exported].filter(n => SURFACE.test(n)).sort();

  // Re-exports and other edges to the SA path from any shipped module (MT29).
  const unresolved = [];
  for (const rel of files.filter(f => f.endsWith('.js') || f.endsWith('.mjs'))) {
    const parsed = moduleEdges(read(root, rel));
    for (const e of parsed.edges) {
      if (e.spec === undefined) { unresolved.push(rel); continue; }
      if (resolveSpecifier(pkg, rel, e.spec)?.path !== `${SAWRAP}.js`) continue;
      reasons.push(e.kind === 'reexport' ? 'sa_friend_reexport_edge' : 'sa_wrapper_edge');
    }
    walk(parsed.ast, n => {
      if (n.type === 'ExportNamedDeclaration' && n.source &&
        (n.specifiers ?? []).some(s => SA_NAMES.has(specName(s.local)) || SA_NAMES.has(specName(s.exported)))) reasons.push('sa_friend_reexport_edge');
      // A shipped module reaching the SA accessor by name is an SA edge too, wherever it comes from:
      // a named import, a property read (for example on a namespace import), or a destructured
      // binding (for example from a dynamic import).
      if (n.type === 'ImportDeclaration' && (n.specifiers ?? []).some(s => s.type === 'ImportSpecifier' && SA_NAMES.has(specName(s.imported))))
        reasons.push('sa_accessor_import_edge');
      if (n.type === 'MemberExpression' && SA_NAMES.has(n.computed ? (typeof n.property.value === 'string' ? n.property.value : undefined) : n.property.name))
        reasons.push('sa_accessor_import_edge');
      if (n.type === 'ObjectPattern' && n.properties.some(pr => pr.type === 'Property' && SA_NAMES.has(pr.computed ? pr.key.value : (pr.key.name ?? pr.key.value))))
        reasons.push('sa_accessor_import_edge');
    });
  }
  if (unresolved.length) reasons.push('unresolved_dynamic_edge');
  checks.unresolved_dynamic = unresolved;

  // Declaration surface of the session module (no MT row; the named boundary in the type layer).
  if (exists(root, `${SESSION}.d.ts`)) {
    const dts = read(root, `${SESSION}.d.ts`);
    if (new RegExp(`\\b${ACCESSOR}\\b`).test(dts)) reasons.push('sa_named_declaration_present');
    if (declarationEdges(dts).some(s => resolveSpecifier(pkg, `${SESSION}.d.ts`, s)?.path.replace(/\.js$/, '') === SAWRAP)) reasons.push('sa_wrapper_edge');
  }

  // The remaining module must load normally; then its namespace and the session class are inspected.
  await probe(reasons, checks, 'session_load', 'required_session_load_failed', async () => {
    const ns = await importFrom(root, `${SESSION}.js`);
    const names = Object.keys(ns);
    if (names.includes(ACCESSOR)) reasons.push('sa_named_export_present');
    const cls = ns.BoundedReadSession;
    const surface = typeof cls === 'function'
      ? [...Object.getOwnPropertyNames(cls), ...Object.getOwnPropertyNames(cls.prototype ?? {})].filter(n => SURFACE.test(n))
      : [];
    if (surface.length) reasons.push('sa_class_surface_present');
    return { namespace_sa: names.filter(n => SURFACE.test(n)).sort(), class_sa: surface.sort(), session_class: typeof cls };
  });
  return result('SL18', reasons, checks);
}
