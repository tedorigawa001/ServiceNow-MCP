// Entry for the AP05 candidate-side checks. Development-only; not collected by vitest (no `.test.`
// in the name) and not shipped. Usage:
//   node tests/candidate/run.mjs <SL05..SL21|SL23> <extracted package root> <A|B|C|full>
// stage (required, so a full candidate is never checked with stage-A scope by accident):
//   A = AP02 stage A, ED06 units only; B = stage A plus the SA part of S01/S06 (ND kept);
//   C = stage B plus the ND part of S01/S06 (S02 kept); full = all AP02 units applied. The record
//   carries the stage that was passed. Slots whose checks depend on the stage (SL10, SL17) accept
//   only A or full and refuse B and C, so they cannot be run on a stage-B or stage-C candidate by
//   accident.
// Prints one JSON result. Exit 0 = pass, 1 = fail (reasons listed), 2 = usage or checker error.
import { resolve } from 'node:path';

const SLOTS = {
  SL05: ['./sl05-sl08-pk01.mjs', 'sl05'],
  SL06: ['./sl05-sl08-pk01.mjs', 'sl06'],
  SL07: ['./sl05-sl08-pk01.mjs', 'sl07'],
  SL08: ['./sl05-sl08-pk01.mjs', 'sl08'],
  SL09: ['./sl09-normal-binding.mjs', 'check'],
  SL10: ['./sl10-ap03-options.mjs', 'check'],
  SL11: ['./sl11-sl12-pk03.mjs', 'sl11'],
  SL12: ['./sl11-sl12-pk03.mjs', 'sl12'],
  SL13: ['./sl13-sl15-pk04.mjs', 'sl13'],
  SL14: ['./sl13-sl15-pk04.mjs', 'sl14'],
  SL15: ['./sl13-sl15-pk04.mjs', 'sl15'],
  SL16: ['./sl16-fake-io-absence.mjs', 'check'],
  SL17: ['./sl17-entry-rejection.mjs', 'check'],
  SL18: ['./sl18-sa-absence.mjs', 'check'],
  SL19: ['./sl19-nd-absence.mjs', 'check'],
  SL20: ['./sl20-legacy-time-absence.mjs', 'check'],
  SL21: ['./sl21-payload-boundary.mjs', 'check'],
  SL23: ['./sl23-s02-absence.mjs', 'check'],
};

const [slot, rootArg, stage] = process.argv.slice(2);
if (!SLOTS[slot] || !rootArg || !['A', 'B', 'C', 'full'].includes(stage)) {
  process.stderr.write(`usage: node tests/candidate/run.mjs <${Object.keys(SLOTS).join('|')}> <package root> <A|B|C|full>\n`);
  process.exit(2);
}
// Write the one result line, wait for it to be flushed, then exit explicitly: candidate timers (for
// example a per-request timeout left by a run that did not finish) must not keep this process alive.
const finish = (line, code) => process.stdout.write(`${line}\n`, () => process.exit(code));
try {
  const [file, name] = SLOTS[slot];
  const check = (await import(file))[name];
  const out = { ...(await check(resolve(rootArg), { stage })), stage };
  finish(JSON.stringify(out), out.verdict === 'pass' ? 0 : 1);
} catch (error) {
  finish(JSON.stringify({ slot, stage, verdict: 'error', error: String(error?.stack ?? error) }), 2);
}
