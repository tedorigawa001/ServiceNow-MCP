// Self-test of mutate-source.mjs on synthetic text and reports (development only; never shipped).
// No product source is read or mutated, and no file is written.
import assert from 'node:assert/strict';
import { FILES, KEPT, ROWS, TESTS, TOTAL_TESTS } from './mutate-source-rows.mjs';
import { assertSandbox, checkTable, failedStatements, judgeBaseline, judgeRow, mutate, statementAt } from './mutate-source.mjs';

let cases = 0;
const check = (name, run) => { run(); cases++; console.log('ok', name); };
const code = expected => error => error.code === expected;

check('the approved table is well formed', () => {
  checkTable(); assert.equal(ROWS.length, 51); assert.equal(KEPT.length, 15);
  const covered = new Set(ROWS.flatMap(r => Object.keys(r.expect)));
  assert.deepEqual(Object.keys(TESTS).filter(id => !covered.has(id) && !KEPT.includes(id)), ['UN-60', 'SP02', 'SP17', 'SP21']);
});
check('only the four named rows may have two edits', () => {
  const tests = { t: ['f', 'n'] }, row = (id, n) => ({ id, edits: Array.from({ length: n }, (_, i) => ['f' + i, 'a', 'b']), expect: { t: 'm' } });
  checkTable([row('K2', 2), row('A', 1)], tests);
  assert.throws(() => checkTable([row('A', 2)], tests), code('edit_count')); assert.throws(() => checkTable([row('K2', 1)], tests), code('edit_count'));
  assert.throws(() => checkTable([row('A', 1), row('A', 1)], tests), code('duplicate_row'));
});

const two = { id: 'X', edits: [['one', 'left', 'L'], ['two', 'right', '$&']] };
const reader = texts => file => texts[file];
check('replaces each target once and literally', () =>
  assert.deepEqual(mutate(two, reader({ one: 'a left b', two: 'c right d' })).map(x => x.after), ['a L b', 'c $& d']));
check('a missing target stops the row', () => assert.throws(() => mutate(two, reader({ one: 'none', two: 'right' })), code('target_missing')));
check('a repeated target stops the row', () => assert.throws(() => mutate(two, reader({ one: 'left left', two: 'right' })), code('target_not_unique')));
check('one matching side of two yields no change at all', () => assert.throws(() => mutate(two, reader({ one: 'left', two: 'none' })), code('target_missing')));
check('refuses to write outside the container copy', () => {
  assert.throws(() => assertSandbox('/work', { SN_MCP_MUTATION_SANDBOX: '1' }, false), code('not_sandboxed'));
  assert.throws(() => assertSandbox('/work', {}, true), code('not_sandboxed'));
  for (const root of ['/tmp', '/workspace', '/work/../src']) assert.throws(() => assertSandbox(root, { SN_MCP_MUTATION_SANDBOX: '1' }, true), code('not_sandboxed'));
  assertSandbox('/work/src', { SN_MCP_MUTATION_SANDBOX: '1' }, true);
});

const line = "  expect(a.first).toBe(1); expect(a.second).toBe(2);";
check('keeps two checks on one line apart', () => {
  assert.equal(statementAt(line, line.indexOf('.toBe(1)') + 2), 'expect(a.first).toBe(1)');
  assert.equal(statementAt(line, line.indexOf('.toBe(2)') + 2), 'expect(a.second).toBe(2)');
  assert.equal(failedStatements('E\n at /work/tests/review/x.test.ts:1:40\n at /work/node_modules/v.js:1:1', () => line).length, 1);
});

const row = { id: 'X', edits: [], expect: { 'SP03': 'a.second' } }, [file, name] = TESTS.SP03;
const report = (message, options = {}) => ({ testResults: FILES.filter(f => f !== options.unloaded).map(f => ({ name: `/work/tests/review/${f}.test.ts`,
  assertionResults: [...(f === file ? [{ fullName: name, status: message === null ? 'passed' : 'failed', failureMessages: message === null ? [] : [message] }] : [{ fullName: 'other', status: 'passed' }]),
    ...(f === options.extra ? [{ fullName: 'side effect', status: 'failed', failureMessages: ['Error: Test timed out in 5000ms.'] }] : [])] })) });
const failedAt = text => `AssertionError: x\n    at /work/tests/review/${file}.test.ts:1:${line.indexOf(text) + 2}`;
const judge = (r, each) => judgeRow(row, r, () => line, each);
check('accepts the planned check', () => assert.equal(judge(report(failedAt('.toBe(2)'))).ok, true));
check('rejects a test that still passes', () => assert.equal(judge(report(null)).expected[0].reason, 'did_not_fail'));
check('rejects a timeout', () => assert.equal(judge(report('Error: Test timed out in 5000ms.\n' + failedAt('.toBe(2)'))).expected[0].reason, 'timed_out'));
check('rejects another check on the same line', () => assert.equal(judge(report(failedAt('.toBe(1)'))).expected[0].reason, 'other_check'));
check('rejects a file that did not load', () => {
  const verdict = judge(report(failedAt('.toBe(2)'), { unloaded: 'native-join-generation' }));
  assert.equal(verdict.ok, false); assert.deepEqual(verdict.unloaded, ['native-join-generation']);
});
check('records an unplanned failure without using it', () => {
  const verdict = judge(report(failedAt('.toBe(2)'), { extra: 'normal-run-limits' }));
  assert.equal(verdict.ok, true); assert.deepEqual(verdict.also_failed, [{ file: 'normal-run-limits', name: 'side effect', timed_out: true }]);
});
check('row J is judged on the separate reports only', () => {
  const j = { id: 'J', edits: [], expect: row.expect };
  assert.equal(judgeRow(j, report(failedAt('.toBe(2)')), () => line).expected[0].reason, 'no_result');
  assert.equal(judgeRow(j, report(null), () => line, { SP03: report(failedAt('.toBe(2)')) }).ok, true);
});
check('the baseline needs exactly the kept failures and every test', () => {
  const full = skip => ({ testResults: FILES.map(f => {
    const kept = KEPT.filter(id => TESTS[id][0] === f && id !== skip).map(id => ({ fullName: TESTS[id][1], status: 'failed', failureMessages: ['E'] }));
    const filler = f === FILES[0] ? TOTAL_TESTS - KEPT.length - (FILES.length - 1) + (skip ? 1 : 0) : 1;
    return { name: `/work/tests/review/${f}.test.ts`, assertionResults: [...kept, ...Array.from({ length: filler }, (_, i) => ({ fullName: `p${i}`, status: 'passed' }))] };
  }) });
  assert.equal(judgeBaseline(full()).ok, true); assert.equal(judgeBaseline(full('#5')).ok, false);
  const extra = full(); extra.testResults[0].assertionResults[0] = { fullName: 'p0', status: 'failed', failureMessages: ['E'] };
  assert.equal(judgeBaseline(extra).ok, false);
  const short = full(); short.testResults[0].assertionResults.pop(); assert.equal(judgeBaseline(short).ok, false);
});
console.log(`mutate-source self-test PASS (${cases} cases)`);
