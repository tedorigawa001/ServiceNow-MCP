// Source-level mutation tool for the migrated vitest tests (development only; never shipped).
// Separate from mutate.mjs, which mutates the packaged candidate for the PΔ rows.
// Rules: docs/BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md section 3.11.
// A row is applied only when every target occurs exactly once; otherwise nothing is written.
// `apply` works only inside the isolated container, on the copy under /work.
// Usage:
//   node tests/candidate/mutate-source.mjs list
//   node tests/candidate/mutate-source.mjs plan  <root>              (count the targets, write nothing)
//   node tests/candidate/mutate-source.mjs apply <root> <row>        (container only)
//   node tests/candidate/mutate-source.mjs each  <row>               (tests that need their own process)
//   node tests/candidate/mutate-source.mjs judge <root> <row|baseline> <report.json> [<test id>=<report.json> ...]
import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { FILES, KEPT, ROWS, RUN_EACH, TESTS, TOTAL_TESTS, TWO_PLACE } from './mutate-source-rows.mjs';

const fail = (code, detail) => { const e = new Error(`${code}: ${detail}`); e.code = code; throw e; };
const sha = text => createHash('sha256').update(text).digest('hex');
const testPath = file => `tests/review/${file}.test.ts`;

/** Table errors are programming errors: refuse the whole table, not one row. */
export function checkTable(rows = ROWS, tests = TESTS, twoPlace = TWO_PLACE) {
  const seen = new Set();
  for (const { id, edits, expect } of rows) {
    if (seen.has(id)) fail('duplicate_row', id);
    seen.add(id);
    if (edits.length !== (twoPlace.includes(id) ? 2 : 1)) fail('edit_count', id);
    if (new Set(edits.map(e => e[0])).size !== edits.length) fail('same_file_twice', id);
    for (const [, from, to] of edits) if (!from || from === to) fail('empty_edit', id);
    if (!Object.keys(expect).length) fail('no_expected_test', id);
    for (const [test, mark] of Object.entries(expect)) if (!tests[test] || !mark) fail('bad_expectation', `${id} ${test}`);
  }
}
export const findRow = id => ROWS.find(r => r.id === id) ?? fail('unknown_row', id);

/** Pure: returns the new texts, or throws before any text is changed. `read` maps a file to its text. */
export function mutate(row, read) {
  const texts = row.edits.map(([file, from]) => {
    const text = read(file), count = text.split(from).length - 1;
    if (count !== 1) fail(count ? 'target_not_unique' : 'target_missing', `${row.id} ${file} x${count}`);
    return text;
  });
  return row.edits.map(([file, from, to], i) => {
    const at = texts[i].indexOf(from);
    return { file, before: texts[i], after: texts[i].slice(0, at) + to + texts[i].slice(at + from.length) };
  });
}
/** The host has neither marker, so a mutated source can never be created there. */
export function assertSandbox(root, env = process.env, inContainer = existsSync('/.dockerenv')) {
  const path = resolve(root);
  if (!inContainer || env.SN_MCP_MUTATION_SANDBOX !== '1' || path !== '/work' && !path.startsWith('/work/'))
    fail('not_sandboxed', path);
}

const failuresOf = report => report.testResults.flatMap(f => f.assertionResults
  .filter(a => a.status === 'failed').map(a => ({ file: basename(f.name, '.test.ts'), name: a.fullName, message: a.failureMessages?.[0] ?? '' })));
const resultOf = (report, [file, name]) => {
  const hits = report.testResults.filter(f => basename(f.name, '.test.ts') === file).flatMap(f => f.assertionResults.filter(a => a.fullName === name));
  return hits.length === 1 ? hits[0] : null;
};
const unloaded = report => FILES.filter(file => !report.testResults.some(f => basename(f.name, '.test.ts') === file && f.assertionResults.length));
const isTimeout = message => /\b(?:Test|Hook) timed out in \d+ms/.test(message);

/** The statement on the line and column that a stack frame names, so that two checks on one line stay apart. */
export function statementAt(line, column) {
  const at = column - 1, start = line.lastIndexOf(';', Math.max(0, at - 1)) + 1, end = line.indexOf(';', at);
  return line.slice(start, end < 0 ? line.length : end).trim();
}
/** Statements in tests/ named by the stack, innermost first. `readLine` returns '' for an unknown position. */
export function failedStatements(message, readLine) {
  return [...message.matchAll(/(tests\/review\/[\w./-]+\.(?:ts|mjs)):(\d+):(\d+)/g)]
    .map(([, file, line, column]) => ({ at: `${file}:${line}:${column}`, text: statementAt(readLine(file, Number(line)), Number(column)) }));
}

/** One row. `each` holds one extra report per expected test for the rows in RUN_EACH. */
export function judgeRow(row, report, readLine, each = {}, tests = TESTS, kept = KEPT) {
  const own = RUN_EACH.includes(row.id);
  const results = Object.entries(row.expect).map(([id, mark]) => {
    const source = own ? each[id] : report, found = source ? resultOf(source, tests[id]) : null, message = found?.failureMessages?.[0] ?? '';
    if (!found) return { id, ok: false, reason: 'no_result' };
    if (found.status !== 'failed') return { id, ok: false, reason: 'did_not_fail', status: found.status };
    if (isTimeout(message)) return { id, ok: false, reason: 'timed_out' };
    const statements = failedStatements(message, readLine), hit = statements.find(s => s.text.includes(mark));
    return hit ? { id, ok: true, at: hit.at } : { id, ok: false, reason: 'other_check', mark, statements, first_line: message.split('\n')[0].slice(0, 200) };
  });
  const planned = new Set([...Object.keys(row.expect), ...kept].map(id => tests[id].join('\n')));
  const missing = unloaded(report);
  return { row: row.id, ok: !missing.length && results.every(r => r.ok), unloaded: missing, expected: results,
    also_failed: failuresOf(report).filter(f => !planned.has(`${f.file}\n${f.name}`)).map(f => ({ file: f.file, name: f.name, timed_out: isTimeout(f.message) })) };
}
/** Without a mutation exactly the kept old tests fail. */
export function judgeBaseline(report, tests = TESTS, kept = KEPT, total = TOTAL_TESTS) {
  const want = new Set(kept.map(id => tests[id].join('\n'))), got = new Set(failuresOf(report).map(f => `${f.file}\n${f.name}`));
  const all = report.testResults.flatMap(f => f.assertionResults), missing = unloaded(report);
  const unexpected = [...got].filter(x => !want.has(x)), absent = [...want].filter(x => !got.has(x));
  const passed = all.filter(a => a.status === 'passed').length;
  return { row: 'baseline', ok: !missing.length && !unexpected.length && !absent.length && all.length === total && passed === total - want.size,
    unloaded: missing, unexpected, absent, tests: all.length, passed };
}

function main([command, ...args]) {
  checkTable();
  const print = value => console.log(JSON.stringify(value, null, 1));
  const reader = root => file => readFileSync(join(root, file), 'utf8');
  if (command === 'list') return print({ rows: ROWS.map(r => ({ id: r.id, edits: r.edits.length, expected: Object.keys(r.expect) })), files: FILES.map(testPath) });
  if (command === 'each') {
    const row = findRow(args[0]);
    return print(RUN_EACH.includes(row.id) ? Object.keys(row.expect).map(id => ({ id, file: testPath(TESTS[id][0]), name: TESTS[id][1] })) : []);
  }
  if (command === 'plan') {
    const read = reader(args[0]), problems = [], files = new Map();
    for (const row of ROWS) {
      try { for (const { file, before } of mutate(row, read)) files.set(file, sha(before)); } catch (error) { problems.push(error.message); }
      for (const [id, mark] of Object.entries(row.expect)) if (!read(testPath(TESTS[id][0])).includes(mark)) problems.push(`mark_missing: ${row.id} ${id} ${mark}`);
    }
    print({ rows: ROWS.length, problems, targets: Object.fromEntries(files) });
    process.exitCode = problems.length ? 1 : 0; return;
  }
  if (command === 'apply') {
    const [root, id] = args; assertSandbox(root);
    const changed = mutate(findRow(id), reader(root));
    for (const { file, after } of changed) writeFileSync(join(root, file), after);
    return print({ row: id, changed: changed.map(({ file, before, after }) => ({ file, before: sha(before), after: sha(after) })) });
  }
  if (command === 'judge') {
    const [root, id, main, ...rest] = args, load = path => JSON.parse(readFileSync(path, 'utf8'));
    const lines = new Map(), readLine = (file, line) => {
      const path = join(root, file);
      if (!lines.has(file)) lines.set(file, existsSync(path) ? readFileSync(path, 'utf8').split('\n') : []);
      return lines.get(file)[line - 1] ?? '';
    };
    const each = Object.fromEntries(rest.map(pair => { const at = pair.indexOf('='); return [pair.slice(0, at), load(pair.slice(at + 1))]; }));
    const verdict = id === 'baseline' ? judgeBaseline(load(main)) : judgeRow(findRow(id), load(main), readLine, each);
    print(verdict); process.exitCode = verdict.ok ? 0 : 1; return;
  }
  fail('usage', 'list | plan <root> | apply <root> <row> | each <row> | judge <root> <row|baseline> <report.json> [id=report.json ...]');
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode = 2; }
}
