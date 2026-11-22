// Self-test for the PΔ mutation generator (mutate.mjs) on a small synthetic package shaped like the
// stage-A candidate. It never touches a real candidate. For every stage-A row it applies the row to
// a fresh copy, checks that only the row's path changed, and runs the row's checker:
//  - static slots (SL16, SL20, SL21) and the early-return presence guards (SL05, SL09, SL13, and SL11
//    for MT44) must pass the PΔ judgement exactly (expected reason, nothing else);
//  - MT45 (SL11) only needs the expected reason here, because the synthetic kernels are stubs and the
//    SL11 value probes cannot run on them; on the real candidate the judgement is exact.
// It also checks that an absent or duplicated target is refused without writing, and the judge.
// Usage: node tests/candidate/mutate-selftest.mjs   (exit 0 = all cases behave as expected)
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { rows, applyRow, judge } from './mutate.mjs';
import { listFiles } from './lib.mjs';
import { check as sl16 } from './sl16-fake-io-absence.mjs';
import { check as sl20 } from './sl20-legacy-time-absence.mjs';
import { check as sl21 } from './sl21-payload-boundary.mjs';
import { sl05 } from './sl05-sl08-pk01.mjs';
import { check as sl09 } from './sl09-normal-binding.mjs';
import { sl11 } from './sl11-sl12-pk03.mjs';
import { sl13 } from './sl13-sl15-pk04.mjs';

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
    static prepareNewReviewComposition() { return { state: 'constructor_bound' }; }
    async #prepareComposition() { return pinReviewReleaseConfig; }
    constructor() { this.startedAt = 'x'; this.budget = createCanonicalReviewBudget; }
    #rollbackConstruction() { this.#stopped = true; }
    stop(code) { this.#stopped = true; return code; }
    async close() { this.#close(); }
    #close() { this.#rollbackConstruction(); }
}
//# sourceMappingURL=bounded-read.js.map`;
const SESSION_DTS = `import { pinReviewReleaseConfig } from './review-release-config.js';
export declare class BoundedReadSession { stop(code: string): string; }
export { pinReviewReleaseConfig };
//# sourceMappingURL=bounded-read.d.ts.map`;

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

for (const row of rows) {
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

const total = 3 + rows.length + 8 + 5;
console.log(failed ? `${failed} case(s) failed` : `all ${total} cases ok`);
process.exitCode = failed ? 1 : 0;
