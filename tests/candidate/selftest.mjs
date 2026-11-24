// Self-test for the candidate checks on small synthetic packages. It never touches a real candidate.
//  - Static checks (SL16, SL20, SL21) and the presence guards of SL05, SL11 and SL13: for each AP5-MT
//    row in scope it builds a fresh copy of a clean synthetic package, applies exactly one mutation,
//    and expects that row's reason code.
//  - SL12: the owner-at-stop judgement used for MT46 (ownerRevokedAtStop) on fixed status values.
//  - Stage argument: run.mjs accepts A|B|C|full and records the stage; SL10 and SL17 refuse B and C.
//  - SL23 is registered in run.mjs.
//  - SL17 at stage full on a stub package: the result does not depend on when `run()` settles (a stub whose
//    `run()` rejects at once when the session stops), a silent charge is still found, and a check body that
//    fails or never finishes still gives a verdict. Each C07-B argument judgement is also found on its own.
// Usage: node tests/candidate/selftest.mjs   (exit 0 = all cases behave as expected)
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { check as sl16 } from './sl16-fake-io-absence.mjs';
import { check as sl20 } from './sl20-legacy-time-absence.mjs';
import { check as sl21 } from './sl21-payload-boundary.mjs';
import { sl05 } from './sl05-sl08-pk01.mjs';
import { sl11, ownerRevokedAtStop } from './sl11-sl12-pk03.mjs';
import { sl13 } from './sl13-sl15-pk04.mjs';
import { rmSync as rm } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { check as sl10 } from './sl10-ap03-options.mjs';
import { check as sl17 } from './sl17-entry-rejection.mjs';

const KERNEL = ['release-family', 'release-comparison', 'release-observation', 'release-comparison-receipt',
  'release-time-owner', 'release-time-handoff'];
const SESSION_JS = `import { createCanonicalReviewBudget } from './review-canonical-budget.js';
export class BoundedReadSession {
  #compositionRevoke;
  constructor() { this.startedAt = 'x'; }
  static prepareNewReviewComposition() { return { state: 'constructor_bound' }; }
  stop(code) { this.#compositionRevoke?.(); return code; }
  #rollbackConstruction() {}
  #close() { this.#rollbackConstruction(); }
}
`;
const map = sources => JSON.stringify({ version: 3, sources, sourcesContent: sources.map(() => 'export {}'), mappings: '' });

function clean() {
  const root = mkdtempSync(join(tmpdir(), 'candidate-selftest-'));
  const put = (rel, text) => { mkdirSync(dirname(join(root, rel)), { recursive: true }); writeFileSync(join(root, rel), text); };
  put('package.json', JSON.stringify({ name: 'synthetic', type: 'module', dependencies: { acorn: '1' } }));
  put('dist/servicenow/bounded-read.js', SESSION_JS);
  put('dist/servicenow/bounded-read.d.ts', 'export declare class BoundedReadSession { stop(code: string): string }\n');
  put('dist/servicenow/bounded-read.js.map', map(['../../src/servicenow/bounded-read.ts']));
  put('dist/servicenow/bounded-read.d.ts.map', map(['../../src/servicenow/bounded-read.ts']));
  put('dist/servicenow/review-canonical-budget.js', 'export const createCanonicalReviewBudget = () => 1;\n');
  for (const k of KERNEL) for (const s of ['.js', '.d.ts', '.js.map', '.d.ts.map'])
    put(`dist/servicenow/review-kernel/${k}${s}`, s.endsWith('.map') ? map([`../../../src/x/${k}.ts`]) : 'export {};\n');
  put('dist/review/review-worker.js', "import { parentPort } from 'node:worker_threads';\nimport * as a from 'acorn';\nexport { parentPort, a };\n");
  put('dist/servicenow/review-evidence-lifecycle.js', 'export function registerReviewEvidenceSession() {}\n');
  put('node_modules/acorn/package.json', JSON.stringify({ name: 'acorn' }));
  // Attached dependencies are not payload: a CommonJS file with a top-level return must not be parsed.
  put('node_modules/acorn/test/cjs-shim.js', "'use strict';\nif (typeof Symbol !== 'function') { return; }\nmodule.exports = 1;\n");
  return { root, put };
}

const append = (root, rel, text) => writeFileSync(join(root, rel), readFileSync(join(root, rel), 'utf8') + text);
const SJS = 'dist/servicenow/bounded-read.js';
const cases = [
  ['SL16', 'MT01', 'fake_js_present', (r, put) => put('dist/servicenow/review-composition-fake-io.js', 'export {};\n')],
  ['SL16', 'MT02', 'fake_declaration_present', (r, put) => put('dist/servicenow/review-composition-fake-io.d.ts', 'export {};\n')],
  ['SL16', 'MT03', 'fake_js_map_present', (r, put) => put('dist/servicenow/review-composition-fake-io.js.map', map(['a.ts']))],
  ['SL16', 'MT04', 'fake_declaration_map_present', (r, put) => put('dist/servicenow/review-composition-fake-io.d.ts.map', map(['a.ts']))],
  ['SL16', 'MT05', 'fake_static_edge', r => append(r, SJS, "import { pin } from './review-composition-fake-io.js';\n")],
  ['SL16', 'MT06', 'fake_aliased_edge', r => append(r, SJS, "const m = './review-composition-' + 'fake-io.js';\nexport const load = () => import(m);\n")],
  ['SL16', 'MT07', 'fake_reexport_edge', r => append(r, SJS, "export { pin } from './review-composition-fake-io.js';\n")],
  ['SL16', 'MT08', 'fake_dynamic_edge', r => append(r, SJS, "export const load2 = () => import('./review-composition-fake-io.js');\n")],
  ['SL16', 'MT08u', 'unresolved_dynamic_edge', r => append(r, SJS, 'export const load3 = n => import(n);\n')],
  ['SL16', 'MT09', 'fake_type_edge', r => append(r, 'dist/servicenow/bounded-read.d.ts', "export type F = import('./review-composition-fake-io.js').X;\n")],
  ['SL16', 'MT09a', 'fake_type_edge', (r, put) => { put('package.json', JSON.stringify({ name: 'synthetic', type: 'module', dependencies: { acorn: '1' }, imports: { '#f': './dist/servicenow/review-composition-fake-io.js' } })); append(r, 'dist/servicenow/bounded-read.d.ts', "export type G = import('#f').X;\n"); }],
  ['SL16', 'MT10', 'fake_map_source_edge', r => writeFileSync(join(r, `${SJS}.map`), map(['../../src/servicenow/review-composition-fake-io.ts']))],
  ['SL20', 'MT33', 'legacy_observation_constructor_edge', r => writeFileSync(join(r, SJS), readFileSync(join(r, SJS), 'utf8').replace("this.startedAt = 'x';", "this.startedAt = 'x'; this.#releaseInputOrigin = 1;").replace('#compositionRevoke;', '#compositionRevoke; #releaseInputOrigin;'))],
  ['SL20', 'MT34', 'legacy_time_stop_edge', r => writeFileSync(join(r, SJS), readFileSync(join(r, SJS), 'utf8').replace('stop(code) {', 'stop(code) { this.clearReleaseComparison?.();'))],
  ['SL20', 'MT35', 'legacy_time_rollback_edge', r => writeFileSync(join(r, SJS), readFileSync(join(r, SJS), 'utf8').replace('#rollbackConstruction() {}', '#rollbackConstruction() { this.releaseObservation?.close(); }'))],
  ['SL20', 'MT36', 'legacy_time_prepare_edge', r => writeFileSync(join(r, SJS), readFileSync(join(r, SJS), 'utf8').replace("static prepareNewReviewComposition() {", "static prepareNewReviewComposition() { createReleaseTimeHandoff();"))],
  ['SL20', 'MT37', 'legacy_time_aliased_edge', (r, put) => { put('package.json', JSON.stringify({ name: 'synthetic', type: 'module', dependencies: { acorn: '1' }, imports: { '#obs': './dist/servicenow/review-kernel/release-observation.js' } })); append(r, SJS, "import * as o from '#obs';\nexport { o };\n"); }],
  ['SL20', 'MT38', 'legacy_time_reexport_edge', r => append(r, SJS, "export * from './review-kernel/release-time-handoff.js';\n")],
  ['SL20', 'MT39', 'legacy_time_dynamic_edge', r => append(r, SJS, "export const h = () => import('./review-kernel/release-time-handoff.js');\n")],
  ['SL20', 'MT40', 'legacy_time_runner_retained', r => writeFileSync(join(r, SJS), readFileSync(join(r, SJS), 'utf8').replace('#close() {', 'async #prepareCompositionIO() {}\n  #close() {'))],
  ['SL20', 'MT41', 'legacy_time_declaration_present', r => append(r, 'dist/servicenow/bounded-read.d.ts', 'type ReleaseInputProjection = { a: 1 };\n')],
  ['SL20', 'MT42', 'legacy_time_js_map_present', r => writeFileSync(join(r, `${SJS}.map`), JSON.stringify({ version: 3, sources: ['a.ts'], sourcesContent: ['createReleaseTimeHandoff()'], mappings: '' }))],
  ['SL20', 'MT43', 'legacy_time_declaration_map_present', r => writeFileSync(join(r, 'dist/servicenow/bounded-read.d.ts.map'), JSON.stringify({ version: 3, sources: ['a.ts'], sourcesContent: ['type ReleaseInputProjection = 1'], mappings: '' }))],
  ['SL21', 'MT52', 'dev_loader_boundary_violation', r => append(r, 'dist/review/review-worker.js', "import 'tsx/esm';\n")],
  ['SL21', 'MT53', 'foreign_dist_boundary_violation', r => append(r, 'dist/review/review-worker.js', "import '../../../other/dist/review/payload-review.js';\n")],
  ['SL21', 'MT54', 'dev_output_in_payload', (r, put) => put('tests/review/stale.js', 'export {};\n')],
  ['SL21', 'MT55', 'dev_bootstrap_in_payload', (r, put) => put('dist/review/dev-worker-bootstrap.mjs', 'export {};\n')],
  ['SL21', 'MT56', 'fixture_authority_retained', r => append(r, 'dist/servicenow/review-evidence-lifecycle.js', 'export function registerPreparedFixtureSource() {}\n')],
  // Required-file rows of the runtime P+ slots: only their static presence guards are exercised here.
  ['SL05', 'MT12', 'required_canonical_kernel_missing', r => rm(join(r, 'dist/servicenow/review-canonical-budget.js'))],
  ['SL11', 'MT44', 'required_time_kernel_missing', r => rm(join(r, 'dist/servicenow/review-kernel/release-time-handoff.js'))],
  ['SL11', 'MT45', 'required_time_map_missing', r => rm(join(r, 'dist/servicenow/review-kernel/release-time-owner.d.ts.map'))],
  ['SL13', 'MT49', 'required_worker_entry_missing', r => rm(join(r, 'dist/review/review-worker.js'))],
  ['SL13', 'MT50', 'required_lifecycle_missing', r => rm(join(r, 'dist/servicenow/review-evidence-lifecycle.js'))],
  ['SL13', 'MT51', 'required_prod_dependency_missing', (r, put) => put('package.json', JSON.stringify({ name: 'synthetic', type: 'module', dependencies: { acorn: '1', saxes: '1' } }))],
];
const checks = { SL16: sl16, SL20: sl20, SL21: sl21, SL05: sl05, SL11: sl11, SL13: sl13 };
let failed = 0;
const base = clean();
for (const slot of ['SL16', 'SL20', 'SL21']) {
  const out = checks[slot](base.root);
  const ok = out.verdict === 'pass';
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${slot} clean -> ${out.verdict} ${out.reasons.join(',')}`);
}
for (const [slot, row, code, mutate] of cases) {
  const c = clean();
  try {
    mutate(c.root, c.put);
    const out = await checks[slot](c.root);
    const ok = out.verdict === 'fail' && out.reasons.includes(code);
    if (!ok) failed++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${slot} ${row} expect ${code} -> ${out.verdict} ${out.reasons.join(',')}`);
  } finally { rmSync(c.root, { recursive: true, force: true }); }
}
rmSync(base.root, { recursive: true, force: true });
// SL12 needs the real session; only its owner-at-stop criterion (AP5-MT46) is exercised here.
const stopCases = [
  ['revoked by stop', { state: 'stopped', primary: { stage: 'owner', code: 'cancelled' }, transport_state: 'revoked' }, true],
  ['owner still ready', { state: 'ready', primary: null, transport_state: 'bound' }, false],
  ['owner still running', { state: 'running', primary: null }, false],
  ['stopped by another failure', { state: 'stopped', primary: { stage: 'owner', code: 'internal_review_error' } }, false],
  ['status read failed', { error: 'internal_review_error' }, false],
  ['no status', undefined, false],
];
for (const [name, status, want] of stopCases) {
  const ok = ownerRevokedAtStop(status) === want;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} SL12 MT46 owner-at-stop ${name} -> ${ownerRevokedAtStop(status)}`);
}
// Stages B and C: run.mjs accepts them and records them; the stage-dependent slots refuse them before
// reading. A stage outside A|B|C|full is refused with a usage error.
const RUN = fileURLToPath(new URL('./run.mjs', import.meta.url));
const empty = mkdtempSync(join(tmpdir(), 'candidate-stage-b-'));
const stageCases = [];
try {
  for (const stage of ['B', 'C']) {
    const r = spawnSync(process.execPath, [RUN, 'SL18', empty, stage], { encoding: 'utf8' });
    let out = {}; try { out = JSON.parse(r.stdout.trim()); } catch {}
    stageCases.push([`run.mjs SL18 stage ${stage} accepted and recorded`, r.status === 1 && out.stage === stage && out.slot === 'SL18']);
  }
  const u = spawnSync(process.execPath, [RUN, 'SL18', empty, 'no-such-stage'], { encoding: 'utf8' });
  stageCases.push(['run.mjs unknown stage refused', u.status === 2 && /A\|B\|C\|full/.test(u.stderr)]);
  // SL23 is registered in run.mjs: on an empty root it runs, reports the missing session and records the stage.
  const s23 = spawnSync(process.execPath, [RUN, 'SL23', empty, 'full'], { encoding: 'utf8' });
  let o23 = {}; try { o23 = JSON.parse(s23.stdout.trim()); } catch {}
  stageCases.push(['run.mjs SL23 registered', s23.status === 1 && o23.slot === 'SL23' && o23.stage === 'full'
    && JSON.stringify(o23.reasons) === '["required_session_missing"]']);
  for (const [name, fn] of [['SL10', sl10], ['SL17', sl17]]) {
    for (const stage of ['B', 'C']) {
      let refused = false; try { await fn(empty, { stage }); } catch (e) { refused = /explicit stage: A or full/.test(String(e?.message)); }
      stageCases.push([`${name} refuses stage ${stage}`, refused]);
    }
  }
} finally { rm(empty, { recursive: true, force: true }); }
// SL17 at stage full on a stub package (not the real session). `run()` of the stub rejects as soon as the session
// stops, before the check body has finished, so the judgement must wait for the body.
const SL17_SESSION = `import { types } from 'node:util';
const fail = code => Object.assign(new Error(code), { code });
export class BoundedReadSession {
  bytes = 0;
  static prepareNewReviewComposition(snapshot, input, options) {
    if (options !== undefined && (types.isProxy(options) || Object.hasOwn(options, 'synthetic_io'))) throw fail('invalid_input');
    return { state: 'constructor_bound' };
  }
  run(work) { return new Promise((res, rej) => { this.abort = rej; Promise.resolve().then(work).then(res, rej); }); }
  stop(code) { this.stopped = code; this.abort(fail(code)); }
  stats() { return { payload_bytes: this.bytes }; }
  chargePayload(text) { if (this.stopped) throw fail(this.stopped); this.bytes += text.length; }
}
`;
const sl17Source = (onReject, before = '') => `export const parseBoundedSourceInput = input => input;
export class BoundedUpdateSetSource {
  constructor(session, input) {
    ${before}
    if (arguments.length > 3 || (arguments.length === 3 && arguments[2] !== undefined)) {
      ${onReject}
      throw Object.assign(new Error('invalid_input'), { code: 'invalid_input' });
    }
  }
}
`;
const sl17Session = (from, to) => {
  if (SL17_SESSION.split(from).length !== 2) throw new Error(`SL17 stub: expected one "${from}"`);
  return SL17_SESSION.replace(from, to);
};
const STOPPED_STATS = sl17Session('stats() {', 'stats() { if (this.stopped) throw fail(this.stopped);');
// `run()` fulfils at the stop, so only the unfinished body can give `normal_session_failed`.
const RUN_FULFILS = sl17Session('this.abort = rej;', 'this.abort = () => res();');
const sl17Cases = [
  ['clean', '', []],
  ['stop at the first rejection', "session.stop('closed');", ['normal_session_failed', 'post_rejection_accounting_lost']],
  ['stop at the fourth argument', "if (arguments.length > 3) session.stop('closed');", ['normal_session_failed', 'post_rejection_accounting_lost']],
  ['no-op charge', 'session.chargePayload = () => {};', ['post_rejection_accounting_lost']],
  ['body fails after the stop', "session.stop('closed');", ['normal_session_failed', 'post_rejection_accounting_lost'], STOPPED_STATS],
  ['body never finishes after the stop', "session.stop('closed'); return { then() {} };",
    ['normal_session_failed', 'post_rejection_accounting_lost', 'source_extra_argument_accepted'], SL17_SESSION, true],
  ['run fulfils but the body never finishes', "session.stop('closed'); return { then() {} };",
    ['normal_session_failed', 'post_rejection_accounting_lost', 'source_extra_argument_accepted'], RUN_FULFILS, true],
  ['only an object third argument accepted', 'if (arguments.length === 3 && arguments[2] !== null) return;', ['source_extra_argument_accepted']],
  ['only a null third argument accepted', 'if (arguments.length === 3 && arguments[2] === null) return;', ['source_extra_argument_accepted']],
  ['only a fourth argument accepted', 'if (arguments.length > 3) return;', ['source_extra_argument_accepted']],
  ['explicit undefined rejected', '', ['explicit_undefined_rejected'], SL17_SESSION, false,
    "if (arguments.length === 3 && arguments[2] === undefined) throw Object.assign(new Error('invalid_input'), { code: 'invalid_input' });"],
];
for (const [name, onReject, want, session = SL17_SESSION, unsettled = false, before = ''] of sl17Cases) {
  const root = mkdtempSync(join(tmpdir(), 'candidate-sl17-'));
  try {
    const put = (rel, text) => { mkdirSync(dirname(join(root, rel)), { recursive: true }); writeFileSync(join(root, rel), text); };
    put('package.json', JSON.stringify({ name: 'synthetic', type: 'module' }));
    put('dist/servicenow/bounded-read.js', session);
    put('dist/servicenow/client.js', "import { BoundedReadSession } from './bounded-read.js';\nexport class ServiceNowClient { createBoundedReadSession() { return new BoundedReadSession(); } }\n");
    put('dist/review/bounded-source.js', sl17Source(onReject, before));
    const out = await sl17(root, { stage: 'full' });
    const ok = out.verdict === (want.length ? 'fail' : 'pass') && JSON.stringify(out.reasons) === JSON.stringify(want)
      && (out.checks.source_constructor?.body_unsettled === true) === unsettled;
    if (!ok) failed++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} SL17 stub ${name} -> ${out.verdict} ${out.reasons.join(',')}`);
  } finally { rm(root, { recursive: true, force: true }); }
}
for (const [name, ok] of stageCases) { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} stage ${name}`); }
console.log(failed ? `${failed} case(s) failed` : `all ${cases.length + 3 + stopCases.length + stageCases.length + sl17Cases.length} cases ok`);
process.exitCode = failed ? 1 : 0;
