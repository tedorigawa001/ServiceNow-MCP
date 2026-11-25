// Self-test for the PΔ mutation generator (mutate.mjs) on a small synthetic package shaped like the
// stage-A candidate. It never touches a real candidate. For every stage-A row it applies the row to
// a fresh copy and checks that only the row's path changed. For the first 33 rows it runs the row's
// checker:
//  - static slots (SL16, SL20, SL21) and the early-return presence guards (SL05, SL09, SL13, and SL11
//    for MT44) must pass the PΔ judgement exactly (expected reason, nothing else);
//  - MT45 (SL11) only needs the expected reason here, because the synthetic kernels are stubs and the
//    SL11 value probes cannot run on them; on the real candidate the judgement is exact.
// The four runtime rows (MT11, MT46..MT48) need the real session to run SL17/SL12, so here they are
// checked for the single intended text change inside the right member and for still parsing.
// The nine SA rows (group 'sa', SL18) run on a second synthetic session shaped like a candidate from
// which SA has been removed (one `static {}` block with the remaining ND registration): the clean
// copy must pass SL18, a copy that still has the stage-A SA pieces must fail with exactly the five
// reasons expected on the stage-A candidate, and every SA row must pass the PΔ judgement exactly.
// The ten ND rows (group 'nd', SL19) run on a third synthetic session shaped like a candidate from which
// SA and ND have been removed (one `static {}` block with a remaining unrelated registration): the clean
// copy must pass SL19, the session of the SA-only stage (ND and the shared driver probe still present) must
// fail with exactly the seven reasons expected on that candidate, and every ND row must pass the judgement.
// The eighteen S02 rows (group 's02') run on a fourth synthetic package shaped like the stage-full candidate
// (session without SA, ND, the claim and the composition-continuation fields; a two-argument source):
// the clean copy must pass SL23, the stage-C shape (claim export/slot/registration, the composition
// fields, the claim declaration, a three-argument source with the creation type, the status draft and the
// observation callbacks) must fail with exactly the ten expected reasons, and every SL23 row must pass the
// judgement. MT66 and MT68 (SL17) need the real session, so here they are checked for the single intended
// text change in the source constructor and for still parsing, and MT66's allow-list is checked in the judge.
// MT69..MT74 (SL17) are checked the same way (MT74 in the session's normal preparation) and are also judged by
// SL17 on a stub package (not the real session); the clean stub must pass.
// The nine SA rows and the ten ND rows are also judged on the stage-full shape, whose session has no `static {}`
// block (MT19 and MT20 then add one); the clean stage-full shape must pass SL18 and SL19.
// It also checks that an absent or duplicated target is refused without writing, and the judge.
// Usage: node tests/candidate/mutate-selftest.mjs   (exit 0 = all cases behave as expected)
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { rows, applyRow, judge, groupRows } from './mutate.mjs';
import { listFiles, moduleEdges } from './lib.mjs';
import { check as sl17 } from './sl17-entry-rejection.mjs';
import { check as sl16 } from './sl16-fake-io-absence.mjs';
import { check as sl20 } from './sl20-legacy-time-absence.mjs';
import { check as sl21 } from './sl21-payload-boundary.mjs';
import { sl05 } from './sl05-sl08-pk01.mjs';
import { check as sl09 } from './sl09-normal-binding.mjs';
import { sl11 } from './sl11-sl12-pk03.mjs';
import { sl13 } from './sl13-sl15-pk04.mjs';
import { check as sl18 } from './sl18-sa-absence.mjs';
import { check as sl19 } from './sl19-nd-absence.mjs';
import { check as sl23 } from './sl23-s02-absence.mjs';

const KERNEL = ['release-family', 'release-comparison', 'release-observation', 'release-comparison-receipt',
  'release-time-owner', 'release-time-handoff'];
const map = src => JSON.stringify({ version: 3, file: 'x.js', sources: [src], names: [], mappings: '' });
const SESSION_JS = `import { pinReviewReleaseConfig } from './review-release-config.js';
import { createCanonicalReviewBudget } from './review-canonical-budget.js';
export class BoundedReadError extends Error {
    constructor(code) { super(code); }
}
export class BoundedReadSession {
    #stopped = false;
    #runOwner = { revoke() {} };
    #budget = { writer: { close() {} } };
    static prepareNewReviewComposition(snapshot, input, options = {}) {
        const fields = Object.getOwnPropertyDescriptors(options);
        if (Reflect.ownKeys(fields).some(k => (k !== 'signal' && k !== 'limits')))
            throw new BoundedReadError('invalid_input');
        return { state: 'constructor_bound' };
    }
    async #prepareComposition() { return pinReviewReleaseConfig; }
    constructor() { this.startedAt = new Date().toISOString(); this.budget = createCanonicalReviewBudget; }
    #rollbackConstruction() {
        const release = (k, operation) => operation?.();
        release('core', this.#budget ? () => this.#budget.writer.close() : undefined);
        this.#stopped = true;
    }
    stop(code) { this.#stopped = true; this.#runOwner.revoke(this.stopCode); return code; }
    async close() { this.#close(); }
    #close() { this.#rollbackConstruction(); }
}
//# sourceMappingURL=bounded-read.js.map`;
const SESSION_DTS = `import { pinReviewReleaseConfig } from './review-release-config.js';
export declare class BoundedReadSession { stop(code: string): string; }
export { pinReviewReleaseConfig };
//# sourceMappingURL=bounded-read.d.ts.map`;

// Session without SA (next stage): ND keeps its slot and registration in the single static block.
const SESSION_B_JS = SESSION_JS
  .replace('export class BoundedReadSession {', 'let nativeStatusProbe;\nexport function takeNativeStatusCompositionProbe() { const p = nativeStatusProbe; nativeStatusProbe = undefined; return p; }\nexport class BoundedReadSession {')
  .replace('    #close() { this.#rollbackConstruction(); }\n}', '    #close() { this.#rollbackConstruction(); }\n    static async #runNativeStatusProbe() { }\n    static {\n        nativeStatusProbe = () => BoundedReadSession.#runNativeStatusProbe();\n    }\n}');
// The same session with the stage-A SA pieces still in it.
const SESSION_A_JS = SESSION_B_JS
  .replace('let nativeStatusProbe;', 'let nativeStatusProbe;\nlet statusProbe;\nexport function takeStatusAcceptanceProbe() { const p = statusProbe; statusProbe = undefined; return p; }')
  .replace('    static async #runNativeStatusProbe() { }', '    static async #runNativeStatusProbe() { }\n    static async #runStatusAcceptanceProbe() { }')
  .replace('        nativeStatusProbe = () => BoundedReadSession.#runNativeStatusProbe();', '        nativeStatusProbe = () => BoundedReadSession.#runNativeStatusProbe();\n        statusProbe = () => BoundedReadSession.#runStatusAcceptanceProbe();');
const SESSION_A_DTS = SESSION_DTS.replace('export { pinReviewReleaseConfig };', 'export declare function takeStatusAcceptanceProbe(): unknown;\nexport { pinReviewReleaseConfig };');
const EXPECTED_STAGE_A_SL18 = ['sa_named_declaration_present', 'sa_named_export_present', 'sa_private_runner_retained',
  'sa_probe_registration_retained', 'sa_probe_slot_present'];

function clean() {
  const root = mkdtempSync(join(tmpdir(), 'candidate-mutate-selftest-'));
  const put = (rel, text) => { mkdirSync(dirname(join(root, rel)), { recursive: true }); writeFileSync(join(root, rel), text); };
  put('package.json', JSON.stringify({ name: 'synthetic', type: 'module', dependencies: { acorn: '1', saxes: '1' } }));
  put('dist/servicenow/bounded-read.js', SESSION_JS);
  put('dist/servicenow/bounded-read.d.ts', SESSION_DTS);
  put('dist/servicenow/bounded-read.js.map', map('../../src/servicenow/bounded-read.ts'));
  put('dist/servicenow/bounded-read.d.ts.map', map('../../src/servicenow/bounded-read.ts'));
  put('dist/servicenow/review-release-config.js', 'export const pinReviewReleaseConfig = () => 1;\n');
  for (const f of ['review-canonical-budget', 'review-canonical-bootstrap-budget'])
    for (const s of ['.js', '.d.ts', '.js.map', '.d.ts.map']) put(`dist/servicenow/${f}${s}`, s.endsWith('.map') ? map(`../../src/x/${f}.ts`) : 'export const createCanonicalReviewBudget = () => 1;\n');
  for (const k of KERNEL) for (const s of ['.js', '.d.ts', '.js.map', '.d.ts.map'])
    put(`dist/servicenow/review-kernel/${k}${s}`, s.endsWith('.map') ? map(`../../../src/x/${k}.ts`) : 'export {};\n');
  put('dist/servicenow/review-kernel/source-values.js', 'export {};\n');
  put('dist/review/review-worker.js', "import { parentPort } from 'node:worker_threads';\nimport * as a from 'acorn';\nexport { parentPort, a };\n//# sourceMappingURL=review-worker.js.map");
  put('dist/servicenow/review-evidence-lifecycle.js', 'export function registerReviewEvidenceSession() {}\n//# sourceMappingURL=review-evidence-lifecycle.js.map');
  put('node_modules/acorn/package.json', JSON.stringify({ name: 'acorn' }));
  put('node_modules/saxes/package.json', JSON.stringify({ name: 'saxes' }));
  return root;
}
const snapshot = root => Object.fromEntries(listFiles(root).concat(['node_modules/saxes/package.json'])
  .map(f => { try { return [f, readFileSync(join(root, ...f.split('/')), 'utf8')]; } catch { return [f, null]; } }));
const changed = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => a[k] !== b[k]).sort();

const CHECK = { SL05: sl05, SL09: sl09, SL11: sl11, SL13: sl13, SL16: sl16, SL20: sl20, SL21: sl21 };
const LOOSE = new Set(['MT45']);
let failed = 0;
const report = (ok, line) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${line}`); };

const base = clean();
for (const slot of ['SL16', 'SL20', 'SL21']) {
  const out = await CHECK[slot](base);
  report(out.verdict === 'pass', `${slot} clean -> ${out.verdict} ${out.reasons.join(',')}`);
}
rmSync(base, { recursive: true, force: true });

const RUNTIME_TEXT = {
  MT11: "(k !== 'signal' && k !== 'limits' && k !== 'synthetic_io')",
  MT46: null,
  MT47: null,
  MT48: 'this.startedAt = new Date(Date.now() - 3600000).toISOString();',
};
const RUNTIME_GONE = {
  MT11: null,
  MT46: 'this.#runOwner.revoke(this.stopCode);',
  MT47: "release('core', this.#budget ? () => this.#budget.writer.close() : undefined);",
  MT48: 'this.startedAt = new Date().toISOString();',
};
for (const row of rows.filter(r => r.group === 'runtime')) {
  const root = clean();
  try {
    const before = snapshot(root);
    applyRow(root, row.id);
    const after = snapshot(root);
    const diff = changed(before, after);
    const text = after[row.path];
    let parses = true;
    try { moduleEdges(text); } catch { parses = false; }
    const added = RUNTIME_TEXT[row.id] === null || text.split(RUNTIME_TEXT[row.id]).length === 2;
    const gone = RUNTIME_GONE[row.id] === null || !text.includes(RUNTIME_GONE[row.id]);
    const ok = diff.length === 1 && diff[0] === row.path && parses && added && gone;
    report(ok, `${row.slot} ${row.id} runtime edit ${row.path} -> diff=${diff.length} parses=${parses} added=${added} removed=${gone}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}

for (const row of rows.filter(r => r.group === 'first')) {
  const root = clean();
  try {
    const before = snapshot(root);
    const rec = applyRow(root, row.id);
    const diff = changed(before, snapshot(root));
    const out = await CHECK[row.slot](root);
    const j = judge(row, out);
    const ok = diff.length === 1 && diff[0] === row.path && (j.ok || (LOOSE.has(row.id) && out.reasons.includes(row.expect)));
    report(ok, `${row.slot} ${row.id} ${rec.op} ${row.path} expect ${row.expect} -> ${out.verdict} ${out.reasons.join(',')}${diff.length !== 1 ? ` diff=${diff}` : ''}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}

// Refusals: an absent or duplicated target is not mutated, and nothing is written.
for (const [name, prep, id, code] of [
  ['absent anchor', r => writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_JS.replace("from './review-release-config.js';", "from './other.js';")), 'MT05', 'target_missing'],
  ['duplicated anchor', r => writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_JS + "\nimport { b } from './review-release-config.js';"), 'MT05', 'target_not_unique'],
  ['duplicated map comment', r => writeFileSync(join(r, 'dist/review/review-worker.js'), "export {};\n//# sourceMappingURL=a.js.map\n//# sourceMappingURL=b.js.map"), 'MT52', 'target_not_unique'],
  ['two session classes', r => writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_JS + '\nexport const Other = class BoundedReadSession { stop() {} };'), 'MT34', 'target_not_unique'],
  ['missing method', r => writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_JS.replace('#rollbackConstruction() {', '#rollbackOther() {').replace('this.#rollbackConstruction()', 'this.#rollbackOther()')), 'MT35', 'target_missing'],
  ['embedded source present', r => writeFileSync(join(r, 'dist/servicenow/bounded-read.js.map'), JSON.stringify({ version: 3, sources: ['a.ts'], sourcesContent: ['x'], mappings: '' })), 'MT10', 'target_not_unique'],
  ['file already added', r => writeFileSync(join(r, 'dist/servicenow/review-composition-fake-io.js'), 'export {};\n'), 'MT01', 'target_not_unique'],
  ['file already deleted', r => rmSync(join(r, 'dist/review/review-worker.js')), 'MT49', 'target_missing'],
  ['anchor twice in file', r => writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_JS + "\nconst again = 'this.#runOwner.revoke(this.stopCode);';"), 'MT46', 'target_not_unique'],
  ['anchor outside member', r => writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_JS.replace('this.#runOwner.revoke(this.stopCode); return code;', 'return code;').replace('this.#stopped = true;\n    }', "this.#stopped = true;\n        this.#runOwner.revoke(this.stopCode);\n    }")), 'MT46', 'target_missing'],
  ['empty map sources', r => writeFileSync(join(r, 'dist/servicenow/bounded-read.js.map'), JSON.stringify({ version: 3, sources: [], mappings: '' })), 'MT10', 'target_missing'],
]) {
  const root = clean();
  try {
    prep(root);
    const before = snapshot(root);
    let got;
    try { applyRow(root, id); got = 'applied'; } catch (e) { got = e.code; }
    const untouched = changed(before, snapshot(root)).length === 0;
    report(got === code && untouched, `refuse ${name} (${id}) -> ${got}${untouched ? '' : ' WROTE'}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}

// Judge: pass verdict, a missing expected reason and an extra reason are all rejected.
const row = rows.find(r => r.id === 'MT33');
for (const [name, out, want] of [
  ['exact', { verdict: 'fail', reasons: ['legacy_observation_constructor_edge'] }, true],
  ['pass verdict', { verdict: 'pass', reasons: [] }, false],
  ['other reason only', { verdict: 'fail', reasons: ['legacy_time_runner_retained'] }, false],
  ['extra reason', { verdict: 'fail', reasons: ['legacy_observation_constructor_edge', 'legacy_time_runner_retained'] }, false],
  ['error result', { verdict: 'error' }, false],
]) report(judge(row, out).ok === want, `judge ${name} -> ${judge(row, out).ok}`);

// SA rows (SL18) on the session without SA.
const cleanB = () => { const r = clean(); writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_B_JS); return r; };
{
  const r = cleanB();
  try { const out = await sl18(r); report(out.verdict === 'pass', `SL18 clean (no SA) -> ${out.verdict} ${out.reasons.join(',')}`); }
  finally { rmSync(r, { recursive: true, force: true }); }
}
{
  const r = clean();
  writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_A_JS);
  writeFileSync(join(r, 'dist/servicenow/bounded-read.d.ts'), SESSION_A_DTS);
  try {
    const out = await sl18(r);
    const same = JSON.stringify(out.reasons) === JSON.stringify(EXPECTED_STAGE_A_SL18);
    report(out.verdict === 'fail' && same, `SL18 stage-A shape -> ${out.verdict} ${out.reasons.join(',')}`);
  } finally { rmSync(r, { recursive: true, force: true }); }
}
for (const row of rows.filter(r => r.group === 'sa')) {
  const root = cleanB();
  try {
    const before = snapshot(root);
    const rec = applyRow(root, row.id);
    const diff = changed(before, snapshot(root));
    const out = await sl18(root);
    const j = judge(row, out);
    report(diff.length === 1 && diff[0] === row.path && j.ok,
      `SL18 ${row.id} ${rec.op} ${row.path} expect ${row.expect}${row.allow.length ? ` allow ${row.allow}` : ''} -> ${out.verdict} ${out.reasons.join(',')}${diff.length !== 1 ? ` diff=${diff}` : ''}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
for (const [name, text, id, code] of [
  ['two static blocks', SESSION_B_JS.replace('    static async #runNativeStatusProbe() { }', '    static async #runNativeStatusProbe() { }\n    static { }'), 'MT20', 'target_not_unique'],
  ['two static blocks', SESSION_B_JS.replace('    static async #runNativeStatusProbe() { }', '    static async #runNativeStatusProbe() { }\n    static { }'), 'MT19', 'target_not_unique'],
]) {
  const root = clean();
  try {
    writeFileSync(join(root, 'dist/servicenow/bounded-read.js'), text);
    const before = snapshot(root);
    let got;
    try { applyRow(root, id); got = 'applied'; } catch (e) { got = e.code; }
    const untouched = changed(before, snapshot(root)).length === 0;
    report(got === code && untouched, `refuse ${name} (${id}) -> ${got}${untouched ? '' : ' WROTE'}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
{
  const root = cleanB();
  try {
    writeFileSync(join(root, 'dist/review/abort-scope-evidence-source-status-probe.js'), 'export {};\n');
    const before = snapshot(root);
    let got;
    try { applyRow(root, 'MT21'); got = 'applied'; } catch (e) { got = e.code; }
    const untouched = changed(before, snapshot(root)).length === 0;
    report(got === 'target_not_unique' && untouched, `refuse wrapper already present (MT21) -> ${got}${untouched ? '' : ' WROTE'}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
// SL18 extras: a shipped module reaching the SA accessor (named import, namespace property, dynamic
// import destructuring), and a package with `exports`.
for (const [name, text] of [
  ['named import', "import { takeStatusAcceptanceProbe } from '../servicenow/bounded-read.js';\nexport const use = () => takeStatusAcceptanceProbe;\n"],
  ['namespace property', "import * as session from '../servicenow/bounded-read.js';\nexport const use = () => session.takeStatusAcceptanceProbe;\n"],
  ['dynamic destructuring', "export const use = async () => { const { takeStatusAcceptanceProbe: take } = await import('../servicenow/bounded-read.js'); return take; };\n"],
]) {
  const r = cleanB();
  writeFileSync(join(r, 'dist/review/sa-user.js'), text);
  try {
    const out = await sl18(r);
    report(out.verdict === 'fail' && JSON.stringify(out.reasons) === '["sa_accessor_import_edge"]', `SL18 accessor ${name} -> ${out.verdict} ${out.reasons.join(',')}`);
  } finally { rmSync(r, { recursive: true, force: true }); }
}
{
  const r = cleanB();
  writeFileSync(join(r, 'package.json'), JSON.stringify({ name: 'synthetic', type: 'module', exports: { '.': './dist/servicenow/bounded-read.js' } }));
  try {
    const out = await sl18(r);
    report(out.verdict === 'pass' && out.checks.wrapper_deep_resolution === 'unknown_package_exports',
      `SL18 package exports -> ${out.verdict} deep=${out.checks.wrapper_deep_resolution}`);
  } finally { rmSync(r, { recursive: true, force: true }); }
}
// Groups: the stage-A default, each named group, and an unknown group (refused).
{
  let unknown;
  try { groupRows('no-such-group'); unknown = 'accepted'; } catch (e) { unknown = e.code; }
  const ok = groupRows().length === 37 && groupRows('sa').length === 9 && groupRows('nd').length === 10 && groupRows('s02').length === 18
    && groupRows('first').length === 33
    && groupRows(undefined, { stageAByDefault: false }).length === rows.length && unknown === 'unknown_group';
  report(ok, `groups default=${groupRows().length} sa=${groupRows('sa').length} nd=${groupRows('nd').length} s02=${groupRows('s02').length} unknown=${unknown}`);
}
const saRow = rows.find(r => r.id === 'MT29');
for (const [name, out, want] of [
  ['MT29 allowed load failure', { verdict: 'fail', reasons: ['required_session_load_failed', 'sa_friend_reexport_edge'] }, true],
  ['MT29 load failure only', { verdict: 'fail', reasons: ['required_session_load_failed'] }, false],
]) report(judge(saRow, out).ok === want, `judge ${name} -> ${judge(saRow, out).ok}`);

// ND rows (SL19) on a session without SA and ND.
const SESSION_C_JS = SESSION_JS
  .replace('export class BoundedReadSession {', 'let sourceConstructionClaim = () => false;\nexport function claimPrivateCompositionSource() { return sourceConstructionClaim(); }\nexport class BoundedReadSession {')
  .replace('    #close() { this.#rollbackConstruction(); }\n}', '    #close() { this.#rollbackConstruction(); }\n    static {\n        sourceConstructionClaim = () => true;\n    }\n}');
const SESSION_ND_JS = SESSION_B_JS.replace('    static async #runNativeStatusProbe() { }', '    static async #runNativeStatusProbe() { }\n    async #probeStatusAcceptance() { }');
const SESSION_ND_DTS = SESSION_DTS.replace('export { pinReviewReleaseConfig };',
  'export type NativeStatusProbeScope = { readonly binding: object };\nexport declare function takeNativeStatusCompositionProbe(): unknown;\nexport { pinReviewReleaseConfig };');
const EXPECTED_SA_ONLY_SL19 = ['nd_driver_probe_retained', 'nd_driver_type_present', 'nd_named_declaration_present', 'nd_named_export_present',
  'nd_private_runner_retained', 'nd_probe_registration_retained', 'nd_probe_slot_present'];
const cleanC = () => { const r = clean(); writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_C_JS); return r; };
{
  const r = cleanC();
  try { const out = await sl19(r); report(out.verdict === 'pass', `SL19 clean (no SA, no ND) -> ${out.verdict} ${out.reasons.join(',')}`); }
  finally { rmSync(r, { recursive: true, force: true }); }
}
{
  const r = clean();
  writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), SESSION_ND_JS);
  writeFileSync(join(r, 'dist/servicenow/bounded-read.d.ts'), SESSION_ND_DTS);
  try {
    const out = await sl19(r);
    report(out.verdict === 'fail' && JSON.stringify(out.reasons) === JSON.stringify(EXPECTED_SA_ONLY_SL19), `SL19 SA-only-stage shape -> ${out.verdict} ${out.reasons.join(',')}`);
  } finally { rmSync(r, { recursive: true, force: true }); }
}
for (const row of rows.filter(r => r.group === 'nd')) {
  const root = cleanC();
  try {
    const before = snapshot(root);
    const rec = applyRow(root, row.id);
    const diff = changed(before, snapshot(root));
    const out = await sl19(root);
    const j = judge(row, out);
    report(diff.length === 1 && diff[0] === row.path && j.ok,
      `SL19 ${row.id} ${rec.op} ${row.path} expect ${row.expect} -> ${out.verdict} ${out.reasons.join(',')}${diff.length !== 1 ? ` diff=${diff}` : ''}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
{
  const root = cleanC();
  try {
    writeFileSync(join(root, 'dist/review/abort-scope-evidence-native-diagnostic.js'), 'export {};\n');
    const before = snapshot(root);
    let got;
    try { applyRow(root, 'MT25'); got = 'applied'; } catch (e) { got = e.code; }
    const untouched = changed(before, snapshot(root)).length === 0;
    report(got === 'target_not_unique' && untouched, `refuse ND root already present (MT25) -> ${got}${untouched ? '' : ' WROTE'}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}

// S02 rows (SL23, and MT66 and MT68 for SL17) on a package shaped like the stage-full candidate.
const SESSION_D_JS = SESSION_JS;
const SOURCE_D_JS = `import { BoundedReadError } from '../servicenow/bounded-read.js';
export class BoundedUpdateSetSource {
    #session;
    constructor(session, input) {
        if (arguments.length > 3 || (arguments.length === 3 && arguments[2] !== undefined)) throw new BoundedReadError('invalid_input');
        this.#session = session; this.input = input;
    }
    async #observeRelease(readRows = () => [], guard = () => undefined) { guard(); return readRows(); }
    release() { return this.#observeRelease(); }
}
export function parseBoundedSourceInput(raw) { return raw; }
//# sourceMappingURL=bounded-source.js.map`;
const SOURCE_D_DTS = `import type { BoundedReadSession } from '../servicenow/bounded-read.js';
export declare class BoundedUpdateSetSource {
    #private;
    constructor(session: BoundedReadSession, input: unknown);
    release(): Promise<unknown>;
}
export declare function parseBoundedSourceInput(raw: unknown): unknown;
//# sourceMappingURL=bounded-source.d.ts.map`;
// The stage-C shape: the claim, its registration and the composition fields in the session, and the
// creation branch, its types and the observation callbacks in the source.
const SESSION_S02_JS = SESSION_C_JS.replace('    #stopped = false;', '    #stopped = false;\n    #compositionKey;\n    #compositionSource;\n    #compositionRevoke;');
const SOURCE_S02_JS = SOURCE_D_JS
  .replace("import { BoundedReadError } from '../servicenow/bounded-read.js';", "import { BoundedReadError, claimPrivateCompositionSource } from '../servicenow/bounded-read.js';")
  .replace(`    constructor(session, input) {
        if (arguments.length > 3 || (arguments.length === 3 && arguments[2] !== undefined)) throw new BoundedReadError('invalid_input');
        this.#session = session; this.input = input;
    }`, `    constructor(session, input, creation) {
        this.#session = session; this.input = input;
        if (creation) { if (!claimPrivateCompositionSource(session, creation.key, this)) throw new BoundedReadError('invalid_input'); void creation.observeReleaseUtc; }
    }`)
  .replace('async #observeRelease(readRows = () => [], guard = () => undefined) {', 'async #observeRelease(readRows = () => [], guard = () => undefined, observeUtc, acceptObservation) {');
const SOURCE_S02_DTS = SOURCE_D_DTS
  .replace('    constructor(session: BoundedReadSession, input: unknown);', '    constructor(session: BoundedReadSession, input: unknown, creation?: CompositionSourceConstruction);')
  .replace('export declare function parseBoundedSourceInput', 'export type StatusAcceptanceDraft = { readonly state: string };\nexport interface CompositionSourceConstruction { readonly key: object; }\nexport declare function parseBoundedSourceInput');
const SESSION_S02_DTS = SESSION_DTS.replace('export { pinReviewReleaseConfig };', 'export declare function claimPrivateCompositionSource(): boolean;\nexport { pinReviewReleaseConfig };');
const EXPECTED_STAGE_C_SL23 = ['s02_claim_declaration_present', 's02_claim_export_present', 's02_claim_import_edge', 's02_claim_registration_retained', 's02_claim_slot_present',
  's02_composition_field_retained', 's02_creation_parameter_retained', 's02_creation_type_present', 's02_observe_callback_retained',
  's02_status_draft_type_present'];
const withSource = (r, js, dts, session, sessionDts = SESSION_DTS) => {
  writeFileSync(join(r, 'dist/servicenow/bounded-read.js'), session);
  writeFileSync(join(r, 'dist/servicenow/bounded-read.d.ts'), sessionDts);
  writeFileSync(join(r, 'dist/review/bounded-source.js'), js);
  writeFileSync(join(r, 'dist/review/bounded-source.d.ts'), dts);
  writeFileSync(join(r, 'dist/review/bounded-source.js.map'), map('../../src/review/bounded-source.ts'));
  writeFileSync(join(r, 'dist/review/bounded-source.d.ts.map'), map('../../src/review/bounded-source.ts'));
  return r;
};
const cleanD = () => withSource(clean(), SOURCE_D_JS, SOURCE_D_DTS, SESSION_D_JS);
// The SA and ND rows must still be detected on the stage-full shape, whose session has no `static {}` block
// left (MT19 and MT20 then add one); the clean stage-full shape passes SL18 and SL19.
for (const [slot, check, group] of [['SL18', sl18, 'sa'], ['SL19', sl19, 'nd']]) {
  {
    const r = cleanD();
    try { const out = await check(r); report(out.verdict === 'pass', `${slot} clean (stage-full shape) -> ${out.verdict} ${out.reasons.join(',')}`); }
    finally { rmSync(r, { recursive: true, force: true }); }
  }
  for (const row of rows.filter(r => r.group === group)) {
    const root = cleanD();
    try {
      const before = snapshot(root);
      applyRow(root, row.id);
      const diff = changed(before, snapshot(root));
      const out = await check(root);
      const j = judge(row, out);
      report(diff.length === 1 && diff[0] === row.path && j.ok,
        `${slot} ${row.id} stage-full shape expect ${row.expect} -> ${out.verdict} ${out.reasons.join(',')}${diff.length !== 1 ? ` diff=${diff}` : ''}`);
    } finally { rmSync(root, { recursive: true, force: true }); }
  }
}
{
  const r = cleanD();
  try { const out = await sl23(r); report(out.verdict === 'pass', `SL23 clean (no S02) -> ${out.verdict} ${out.reasons.join(',')}`); }
  finally { rmSync(r, { recursive: true, force: true }); }
}
{
  const r = withSource(clean(), SOURCE_S02_JS, SOURCE_S02_DTS, SESSION_S02_JS, SESSION_S02_DTS);
  try {
    const out = await sl23(r);
    report(out.verdict === 'fail' && JSON.stringify(out.reasons) === JSON.stringify(EXPECTED_STAGE_C_SL23), `SL23 stage-C shape -> ${out.verdict} ${out.reasons.join(',')}`);
  } finally { rmSync(r, { recursive: true, force: true }); }
}
// A stub package on which SL17 runs at stage full (not the real session): a guard for the options, a session whose
// `run()` settles with its work, and a charge that counts bytes; the source is SOURCE_D_JS.
const SL17_SESSION_JS = `import { types } from 'node:util';
export class BoundedReadError extends Error {
    constructor(code) { super(code); this.code = code; }
}
export class BoundedReadSession {
    bytes = 0;
    static prepareNewReviewComposition(snapshot, input, options = {}) {
        if (!options || typeof options !== 'object' || types.isProxy(options))
            throw new BoundedReadError('invalid_input');
        const fields = Object.getOwnPropertyDescriptors(options);
        if (Reflect.ownKeys(fields).some(k => (k !== 'signal' && k !== 'limits')))
            throw new BoundedReadError('invalid_input');
        return { state: 'constructor_bound' };
    }
    async run(work) { return await work(); }
    stats() { return { payload_bytes: this.bytes }; }
    chargePayload(text) { this.bytes += text.length; }
}
`;
const sl17Stub = () => {
  const root = withSource(clean(), SOURCE_D_JS, SOURCE_D_DTS, SL17_SESSION_JS);
  writeFileSync(join(root, 'dist/servicenow/client.js'), "import { BoundedReadSession } from './bounded-read.js';\nexport class ServiceNowClient { createBoundedReadSession() { return new BoundedReadSession(); } }\n");
  return root;
};
for (const row of rows.filter(r => r.group === 's02' && r.slot === 'SL23')) {
  const root = cleanD();
  try {
    const before = snapshot(root);
    const rec = applyRow(root, row.id);
    const diff = changed(before, snapshot(root));
    const out = await sl23(root);
    const j = judge(row, out);
    report(diff.length === 1 && diff[0] === row.path && j.ok,
      `SL23 ${row.id} ${rec.op} ${row.path} expect ${row.expect} -> ${out.verdict} ${out.reasons.join(',')}${diff.length !== 1 ? ` diff=${diff}` : ''}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
for (const [id, marker] of [['MT66', "session.stop('closed');"], ['MT68', 'session.chargePayload = () => {};'],
  ['MT69', "typeof arguments[2] === 'object' && arguments[2] !== null) return;"], ['MT70', 'arguments[2] === null) return;'],
  ['MT71', 'if (arguments.length > 3) return;'], ['MT72', "arguments[2] === undefined) throw new Error('mutation');"],
  ['MT73', "throw new TypeError('mutation');"], ['MT74', "typeof options !== 'object' || false)"]]) {
  const root = id === 'MT74' ? sl17Stub() : cleanD();
  const rel = id === 'MT74' ? 'dist/servicenow/bounded-read.js' : 'dist/review/bounded-source.js';
  try {
    const before = snapshot(root);
    applyRow(root, id);
    const after = snapshot(root);
    const diff = changed(before, after);
    const text = after[rel];
    let parses = true;
    try { moduleEdges(text); } catch { parses = false; }
    const added = text.split(marker).length === 2;
    report(diff.length === 1 && diff[0] === rel && parses && added,
      `SL17 ${id} runtime edit ${rel} -> diff=${diff.length} parses=${parses} added=${added}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
{
  const r = sl17Stub();
  try { const out = await sl17(r, { stage: 'full' }); report(out.verdict === 'pass', `SL17 stub clean -> ${out.verdict} ${out.reasons.join(',')}`); }
  finally { rmSync(r, { recursive: true, force: true }); }
}
for (const id of ['MT69', 'MT70', 'MT71', 'MT72', 'MT73', 'MT74']) {
  const row = rows.find(r => r.id === id), root = sl17Stub();
  try {
    applyRow(root, id);
    const out = await sl17(root, { stage: 'full' });
    report(judge(row, out).ok && row.allow.length === 0, `SL17 stub ${id} expect ${row.expect} -> ${out.verdict} ${out.reasons.join(',')}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
for (const [name, from, to, code] of [
  ['no Proxy guard', 'types.isProxy(options)', 'Boolean(options.x)', 'target_missing'],
  ['two Proxy guards', 'types.isProxy(options)', 'types.isProxy(options) || types.isProxy(options)', 'target_not_unique'],
]) {
  const root = sl17Stub();
  try {
    const f = join(root, 'dist/servicenow/bounded-read.js');
    writeFileSync(f, readFileSync(f, 'utf8').replace(from, to));
    const before = snapshot(root);
    let got;
    try { applyRow(root, 'MT74'); got = 'applied'; } catch (e) { got = e.code; }
    const untouched = changed(before, snapshot(root)).length === 0;
    report(got === code && untouched, `refuse ${name} (MT74) -> ${got}${untouched ? '' : ' WROTE'}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
const mt66 = rows.find(r => r.id === 'MT66'), mt68 = rows.find(r => r.id === 'MT68');
for (const [name, row, out, want] of [
  ['MT66 with the allowed run failure', mt66, { verdict: 'fail', reasons: ['normal_session_failed', 'post_rejection_accounting_lost'] }, true],
  ['MT66 run failure only', mt66, { verdict: 'fail', reasons: ['normal_session_failed'] }, false],
  ['MT68 with a run failure', mt68, { verdict: 'fail', reasons: ['normal_session_failed', 'post_rejection_accounting_lost'] }, false],
]) report(judge(row, out).ok === want, `judge ${name} -> ${judge(row, out).ok}`);
// A missing session or source class is not passed silently.
for (const [name, js] of [['no source class', SOURCE_D_JS.replace('class BoundedUpdateSetSource', 'class OtherSource')],
  ['two source classes', SOURCE_D_JS + '\nexport const Other = class BoundedUpdateSetSource { constructor(s, i) { } };']]) {
  const r = cleanD();
  writeFileSync(join(r, 'dist/review/bounded-source.js'), js);
  try { const out = await sl23(r); report(out.verdict === 'fail' && JSON.stringify(out.reasons) === '["required_session_missing"]', `SL23 ${name} -> ${out.verdict} ${out.reasons.join(',')}`); }
  finally { rmSync(r, { recursive: true, force: true }); }
}
for (const [name, js, id, code] of [
  ['no source class', SOURCE_D_JS.replace('class BoundedUpdateSetSource', 'class OtherSource'), 'MT61', 'target_missing'],
  ['two source classes', SOURCE_D_JS + '\nexport const Other = class BoundedUpdateSetSource { constructor(s, i) { } };', 'MT66', 'target_not_unique'],
]) {
  const root = cleanD();
  try {
    writeFileSync(join(root, 'dist/review/bounded-source.js'), js);
    const before = snapshot(root);
    let got;
    try { applyRow(root, id); got = 'applied'; } catch (e) { got = e.code; }
    const untouched = changed(before, snapshot(root)).length === 0;
    report(got === code && untouched, `refuse ${name} (${id}) -> ${got}${untouched ? '' : ' WROTE'}`);
  } finally { rmSync(root, { recursive: true, force: true }); }
}

const total = 3 + rows.length + 11 + 5 + 2 + 3 + 2 + 5 + 2 + 1 + 2 + 2 + 2 + 3 + 1 + 6 + 2 + 2 + 19;
console.log(failed ? `${failed} case(s) failed` : `all ${total} cases ok`);
process.exitCode = failed ? 1 : 0;
