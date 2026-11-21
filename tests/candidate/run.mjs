// Entry for the AP05 candidate-side checks. Development-only; not collected by vitest (no `.test.`
// in the name) and not shipped. Usage:
//   node tests/candidate/run.mjs <SL09|SL16|SL17|SL20|SL21> <extracted package root>
// Prints one JSON result. Exit 0 = pass, 1 = fail (reasons listed), 2 = usage or checker error.
import { resolve } from 'node:path';

const SLOTS = {
  SL09: './sl09-normal-binding.mjs',
  SL16: './sl16-fake-io-absence.mjs',
  SL17: './sl17-entry-rejection.mjs',
  SL20: './sl20-legacy-time-absence.mjs',
  SL21: './sl21-payload-boundary.mjs',
};

const [slot, rootArg] = process.argv.slice(2);
if (!SLOTS[slot] || !rootArg) {
  process.stderr.write(`usage: node tests/candidate/run.mjs <${Object.keys(SLOTS).join('|')}> <package root>\n`);
  process.exit(2);
}
try {
  const { check } = await import(SLOTS[slot]);
  const out = await check(resolve(rootArg));
  process.stdout.write(`${JSON.stringify(out)}\n`);
  process.exitCode = out.verdict === 'pass' ? 0 : 1;
} catch (error) {
  process.stdout.write(`${JSON.stringify({ slot, verdict: 'error', error: String(error?.stack ?? error) })}\n`);
  process.exitCode = 2;
}
