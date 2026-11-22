// AP5-SL19 (P0, PK02 ND): separate input and judgement from SL18. The remaining session module loads
// normally, and the old native-diagnostic (ND) path is gone from it: no named/namespace/class surface,
// no module-level probe slot, no private runner, no registration in `static {}`, no edge to the retired
// ND root (static, re-export, resolved dynamic, or a declaration-layer type reference), no shipped module
// reaching the ND accessor by name, no ND root JS/declaration/map in the payload, and none of the
// native-driver-only edges of the session: the private `#probeStatusAcceptance` that accepts the driver
// (`native.begin` / `native.run`) and the ND-only types in the session declaration.
// Reason codes follow AP5-MT14/16/18/20/25..28/30/31. `nd_accessor_import_edge`, `nd_driver_probe_retained`
// and `nd_driver_type_present` have no MT row (approved 2026-11-22 as part of the SL19 scope).
// The retired ND root is never imported (SP07). Its deep resolution is judged from the payload alone and
// recorded separately; with a package `exports` field the judgement is recorded as unknown instead.
import { listFiles, read, exists, resolveSpecifier, moduleEdges, declarationEdges, importFrom, probe, result } from './lib.mjs';

const SESSION = 'dist/servicenow/bounded-read';
const NDROOT = 'dist/review/abort-scope-evidence-native-diagnostic';
const ACCESSOR = 'takeNativeStatusCompositionProbe';
const ND_NAMES = new Set([ACCESSOR, 'probeNativeStatusComposition']);
const SLOT = 'nativeStatusProbe';
const RUNNER = 'runNativeStatusProbe';
const DRIVER_PROBE = 'probeStatusAcceptance';
const DRIVER_TYPES = ['NativeStatusProbeScope', 'NativeStatusCompositionResult', 'NativeStatusDriver', 'NativeStatusProbe'];
const SURFACE = /native_?status/i;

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
  if (!exists(root, `${SESSION}.js`)) return result('SL19', ['required_session_missing'], checks);
  const pkg = JSON.parse(read(root, 'package.json'));
  const files = listFiles(root);

  // Retired ND root in the payload (MT25..MT28) and its deep resolution (recorded, not a reason).
  for (const [suffix, code] of [['.js', 'nd_wrapper_js_present'], ['.d.ts', 'nd_wrapper_declaration_present'],
    ['.js.map', 'nd_wrapper_js_map_present'], ['.d.ts.map', 'nd_wrapper_declaration_map_present']]) {
    if (files.includes(NDROOT + suffix)) reasons.push(code);
  }
  checks.package_exports = pkg.exports !== undefined;
  checks.wrapper_deep_resolution = checks.package_exports ? 'unknown_package_exports'
    : files.includes(`${NDROOT}.js`) ? 'resolvable' : 'not_found';

  // Structure of the session module (MT14, MT16, MT18, MT20) and the driver-accepting private method.
  const { ast } = moduleEdges(read(root, `${SESSION}.js`));
  const exported = new Set();
  walk(ast, (n, parents) => {
    if (n.type === 'ExportNamedDeclaration' && !n.source) {
      const d = n.declaration;
      if (d?.id?.name) exported.add(d.id.name);
      for (const v of d?.declarations ?? []) if (v.id?.name) exported.add(v.id.name);
      for (const s of n.specifiers ?? []) exported.add(specName(s.exported));
    }
    if (n.type === 'VariableDeclarator' && n.id?.name === SLOT && parents.at(-2)?.type === 'Program') reasons.push('nd_probe_slot_present');
    if (n.type === 'VariableDeclarator' && n.id?.name === SLOT && parents.at(-3)?.type === 'Program' && parents.at(-2)?.type === 'ExportNamedDeclaration') reasons.push('nd_probe_slot_present');
    if ((n.type === 'MethodDefinition' || n.type === 'PropertyDefinition') && n.key?.type === 'PrivateIdentifier' && n.key.name === RUNNER) reasons.push('nd_private_runner_retained');
    if ((n.type === 'MethodDefinition' || n.type === 'PropertyDefinition') && n.key?.type === 'PrivateIdentifier' && n.key.name === DRIVER_PROBE) reasons.push('nd_driver_probe_retained');
    if (n.type === 'AssignmentExpression' && n.left?.type === 'Identifier' && n.left.name === SLOT && parents.some(p => p.type === 'StaticBlock')) reasons.push('nd_probe_registration_retained');
  });
  if (exported.has(ACCESSOR)) reasons.push('nd_named_export_present');
  checks.session_exports = [...exported].filter(n => SURFACE.test(n)).sort();

  // Edges to the ND path from any shipped module (MT30 for a resolved dynamic edge).
  const unresolved = [];
  for (const rel of files.filter(f => f.endsWith('.js') || f.endsWith('.mjs'))) {
    const parsed = moduleEdges(read(root, rel));
    for (const e of parsed.edges) {
      if (e.spec === undefined) { unresolved.push(rel); continue; }
      if (resolveSpecifier(pkg, rel, e.spec)?.path !== `${NDROOT}.js`) continue;
      reasons.push({ dynamic: 'nd_friend_dynamic_edge', reexport: 'nd_friend_reexport_edge', static: 'nd_wrapper_edge' }[e.kind]);
    }
    walk(parsed.ast, n => {
      if (n.type === 'ExportNamedDeclaration' && n.source &&
        (n.specifiers ?? []).some(s => ND_NAMES.has(specName(s.local)) || ND_NAMES.has(specName(s.exported)))) reasons.push('nd_friend_reexport_edge');
      // A shipped module reaching the ND accessor by name: named import, property read, destructuring.
      if (n.type === 'ImportDeclaration' && (n.specifiers ?? []).some(s => s.type === 'ImportSpecifier' && ND_NAMES.has(specName(s.imported))))
        reasons.push('nd_accessor_import_edge');
      if (n.type === 'MemberExpression' && ND_NAMES.has(n.computed ? (typeof n.property.value === 'string' ? n.property.value : undefined) : n.property.name))
        reasons.push('nd_accessor_import_edge');
      if (n.type === 'ObjectPattern' && n.properties.some(pr => pr.type === 'Property' && ND_NAMES.has(pr.computed ? pr.key.value : (pr.key.name ?? pr.key.value))))
        reasons.push('nd_accessor_import_edge');
    });
  }
  if (unresolved.length) reasons.push('unresolved_dynamic_edge');
  checks.unresolved_dynamic = unresolved;

  // Declaration layer of the session module: the named boundary, ND-root type references (MT31) and
  // the ND-only driver types.
  if (exists(root, `${SESSION}.d.ts`)) {
    const dts = read(root, `${SESSION}.d.ts`);
    if (new RegExp(`\\b${ACCESSOR}\\b`).test(dts)) reasons.push('nd_named_declaration_present');
    if (declarationEdges(dts).some(s => resolveSpecifier(pkg, `${SESSION}.d.ts`, s)?.path.replace(/\.js$/, '') === NDROOT)) reasons.push('nd_friend_type_edge');
    const types = DRIVER_TYPES.filter(t => new RegExp(`\\b${t}\\b`).test(dts));
    if (types.length) reasons.push('nd_driver_type_present');
    checks.declaration_driver_types = types;
  }

  // The remaining module must load normally; then its namespace and the session class are inspected.
  await probe(reasons, checks, 'session_load', 'required_session_load_failed', async () => {
    const ns = await importFrom(root, `${SESSION}.js`);
    const names = Object.keys(ns);
    if (names.includes(ACCESSOR)) reasons.push('nd_named_export_present');
    const cls = ns.BoundedReadSession;
    const surface = typeof cls === 'function'
      ? [...Object.getOwnPropertyNames(cls), ...Object.getOwnPropertyNames(cls.prototype ?? {})].filter(n => SURFACE.test(n))
      : [];
    if (surface.length) reasons.push('nd_class_surface_present');
    return { namespace_nd: names.filter(n => SURFACE.test(n)).sort(), class_nd: surface.sort(), session_class: typeof cls };
  });
  return result('SL19', reasons, checks);
}
