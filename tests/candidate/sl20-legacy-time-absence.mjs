// AP5-SL20 (P0, PK03): the session has no edge to the legacy synthetic time continuation, while the
// six pure release value modules stay shipped. Reason codes follow AP5-MT33..MT43. Static only.
import { listFiles, read, exists, resolveSpecifier, moduleEdges, mapContents, result } from './lib.mjs';

const SESSION = 'dist/servicenow/bounded-read';
const KERNEL = ['release-family', 'release-comparison', 'release-observation', 'release-comparison-receipt',
  'release-time-owner', 'release-time-handoff'].map(n => `dist/servicenow/review-kernel/${n}`);
const TIME_MODULES = new Set(KERNEL.map(k => `${k}.js`));
// Private members and helpers that only existed for the legacy fake-200 time continuation.
const LEGACY_MEMBERS = ['prepareCompositionIO', 'finishCompositionTime', 'clearReleaseComparison', 'captureReleaseInput',
  'consumeReleaseInput', 'failReleaseInput', 'releaseInputOrigin', 'releaseInputProjection', 'releaseInputState',
  'releaseObservation', 'releaseComparison', 'releaseComparisonProjection', 'releaseTimeDiagnostic'];
const LEGACY_TYPES = ['ReleaseInputProjection', 'ReleaseInputOrigin', 'PreparedSummary'];
const LEGACY_CALLS = ['createReleaseObservation', 'createReleaseTimeHandoff'];

const nameOf = key => key?.type === 'PrivateIdentifier' || key?.type === 'Identifier' ? key.name : key?.value;

export function check(root) {
  const reasons = [], checks = {};
  if (!exists(root, `${SESSION}.js`)) return result('SL20', ['required_session_missing'], checks);
  const files = new Set(listFiles(root));
  const missing = KERNEL.flatMap(k => ['.js', '.d.ts', '.js.map', '.d.ts.map'].map(s => k + s)).filter(f => !files.has(f));
  if (missing.length) { reasons.push('required_time_kernel_missing'); checks.kernel_missing = missing; }
  const pkg = JSON.parse(read(root, 'package.json'));
  const { ast, edges } = moduleEdges(read(root, `${SESSION}.js`));
  for (const e of edges) {
    if (e.spec === undefined) { reasons.push('unresolved_dynamic_edge'); continue; }
    const target = resolveSpecifier(pkg, `${SESSION}.js`, e.spec);
    if (!target || !TIME_MODULES.has(target.path)) continue;
    if (target.alias || e.alias) reasons.push('legacy_time_aliased_edge');
    else if (e.kind === 'reexport') reasons.push('legacy_time_reexport_edge');
    else if (e.kind === 'dynamic') reasons.push('legacy_time_dynamic_edge');
    else reasons.push('legacy_time_import_edge');
  }
  // Member-level edges, attributed to the session method that holds them. A legacy field used in a
  // method is reported both as the method edge and as a retained runner member when the field is
  // also declared. PΔ judges each row against a fixed allow-list (mutate.mjs); the stage-A MT33
  // mutation uses an undeclared legacy member, so only the constructor edge is expected.
  const classes = [];
  const walk = (n, fn) => {
    if (!n || typeof n.type !== 'string') return;
    fn(n);
    for (const k of Object.keys(n)) {
      const v = n[k];
      if (Array.isArray(v)) v.forEach(c => walk(c, fn));
      else if (v && typeof v === 'object' && typeof v.type === 'string') walk(v, fn);
    }
  };
  walk(ast, n => { if ((n.type === 'ClassDeclaration' || n.type === 'ClassExpression') && n.id?.name === 'BoundedReadSession') classes.push(n); });
  if (!classes.length) reasons.push('required_session_missing');
  let stopFound = false;
  for (const cls of classes) for (const m of cls.body.body) {
    const name = nameOf(m.key);
    if (LEGACY_MEMBERS.includes(name)) reasons.push('legacy_time_runner_retained');
    if (m.type !== 'MethodDefinition') continue;
    if (name === 'stop') stopFound = true;
    const uses = new Set();
    walk(m.value, n => {
      if (n.type === 'MemberExpression' && LEGACY_MEMBERS.includes(nameOf(n.property))) uses.add(nameOf(n.property));
      if (n.type === 'Identifier' && LEGACY_CALLS.includes(n.name)) uses.add(n.name);
    });
    if (!uses.size) continue;
    if (m.kind === 'constructor') reasons.push('legacy_observation_constructor_edge');
    else if (name === 'stop') reasons.push('legacy_time_stop_edge');
    else if (name === 'rollbackConstruction' || name === 'close') reasons.push('legacy_time_rollback_edge');
    else if (/prepare/i.test(name)) reasons.push('legacy_time_prepare_edge');
    else reasons.push('legacy_time_runner_retained');
  }
  if (classes.length && !stopFound) reasons.push('required_normal_stop_missing');
  if (exists(root, `${SESSION}.d.ts`) && LEGACY_TYPES.some(t => read(root, `${SESSION}.d.ts`).includes(t))) reasons.push('legacy_time_declaration_present');
  for (const [suffix, code] of [['.js.map', 'legacy_time_js_map_present'], ['.d.ts.map', 'legacy_time_declaration_map_present']]) {
    if (!files.has(SESSION + suffix)) continue;
    const { sources, contents } = mapContents(read(root, SESSION + suffix));
    const text = sources.join('\n') + contents.join('\n');
    if ([...LEGACY_TYPES, ...LEGACY_CALLS, 'clearReleaseComparison'].some(t => text.includes(t))) reasons.push(code);
  }
  checks.session_classes = classes.length;
  return result('SL20', reasons, checks);
}
