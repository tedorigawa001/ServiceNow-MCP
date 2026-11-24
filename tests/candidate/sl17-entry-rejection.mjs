// AP5-SL17 (P0, AP03 cross entry): after a normal preparation succeeds, every forbidden own
// `synthetic_io`, a compound fault and an outer Proxy are rejected synchronously with
// `invalid_input` before the release policy provider runs; the source constructor keeps C07-B
// (explicit undefined accepted, any other third value or a fourth argument rejected).
// C07-B lands with the AP02 S02 stage; for stage A (ED06 units only) those constructor checks are
// recorded as out of scope instead of run, because the stage-A source still has the old branch.
// With the constructor checks, the same session must keep accounting after the rejections: one
// `chargePayload('x')` adds exactly one payload byte (ED04; `post_rejection_accounting_lost`, AP5-MT66 and
// AP5-MT68, approved 2026-11-24 with the SL23 design). The judgement waits for the check body itself, not only
// for `run()`: a stopped session rejects `run()`, and that may happen before the body has recorded its results.
// That wait after `run()` has settled is at most BODY_WAIT_MS; a body still unfinished then is recorded
// (`body_unsettled`) and reported as `normal_session_failed`, so a verdict is still produced.
// Runtime check against the extracted candidate only. Reason code for a missing early guard
// follows AP5-MT11.
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { exists, result } from './lib.mjs';

const input = { update_set_sys_id: 'a'.repeat(32) };
const origin = 'https://candidate-sl17.invalid';
const BODY_WAIT_MS = 5000;
const snapshot = extra => ({ instanceUrl: origin, authMode: 'per-user', perUserBearerToken: 'CANDIDATE_CHECK_ONLY',
  oauth: { clientId: 'unused', clientSecret: 'unused' }, ...extra });
const fakeResponses = { responses: [] };

/** Call synchronously; report the thrown code, whether a value (or thenable) came back, and drain it. */
async function attempt(fn) {
  let value, error;
  try { value = fn(); } catch (e) { error = e; }
  const thenable = !!value && typeof value.then === 'function';
  if (thenable) await Promise.resolve(value).catch(() => undefined);
  return { code: error?.code, threw: error !== undefined, returned: value !== undefined, thenable, state: value?.state };
}

export async function check(root, { stage } = {}) {
  if (stage !== 'A' && stage !== 'full') throw new Error('SL17 needs an explicit stage: A or full');
  const reasons = [], checks = {};
  for (const rel of ['dist/servicenow/bounded-read.js', 'dist/review/bounded-source.js', 'dist/servicenow/client.js'])
    if (!exists(root, rel)) return result('SL17', ['required_session_missing'], checks);
  const mod = rel => import(pathToFileURL(join(root, ...rel.split('/'))).href);
  const { BoundedReadSession } = await mod('dist/servicenow/bounded-read.js');
  const { BoundedUpdateSetSource, parseBoundedSourceInput } = await mod('dist/review/bounded-source.js');
  const { ServiceNowClient } = await mod('dist/servicenow/client.js');
  const prepare = options => BoundedReadSession.prepareNewReviewComposition(snapshot(), input, options);

  // Normal success first: absence results do not count before the normal path works (P0 rule).
  const normal = await attempt(() => prepare());
  checks.normal = normal;
  if (normal.threw || normal.thenable || normal.state !== 'constructor_bound') {
    return result('SL17', ['normal_preparation_failed'], checks);
  }

  const provider = { calls: 0 };
  const withProvider = options => BoundedReadSession.prepareNewReviewComposition(
    snapshot({ reviewReleaseConfigProvider: () => { provider.calls++; return undefined; } }), input, options);
  const variants = {
    own_enumerable: { synthetic_io: fakeResponses },
    own_non_enumerable: Object.defineProperty({}, 'synthetic_io', { value: fakeResponses }),
    own_undefined: { synthetic_io: undefined },
    compound: { synthetic_io: fakeResponses, unexpected: true },
  };
  for (const [name, options] of Object.entries(variants)) {
    provider.calls = 0;
    const r = await attempt(() => withProvider(options));
    checks[name] = { ...r, provider_calls: provider.calls };
    if (r.code !== 'invalid_input' || r.returned || provider.calls !== 0) reasons.push('synthetic_early_guard_missing');
  }

  let traps = 0;
  const proxy = new Proxy({}, { ownKeys: () => { traps++; return []; }, getOwnPropertyDescriptor: () => { traps++; return undefined; },
    getPrototypeOf: () => { traps++; return null; }, get: () => { traps++; return undefined; } });
  const p = await attempt(() => prepare(proxy));
  checks.outer_proxy = { ...p, traps };
  if (p.code !== 'invalid_input' || traps !== 0) reasons.push('outer_proxy_not_rejected');

  checks.stage = stage;
  if (stage === 'A') {
    checks.source_constructor = 'out_of_scope_stage_A';
    return result('SL17', reasons, checks);
  }
  // C07-B source constructor arguments, inside a normal session that never dispatches.
  const client = new ServiceNowClient(snapshot());
  const session = client.createBoundedReadSession({ fetch: async () => { throw new Error('no dispatch in SL17'); } });
  const parsed = parseBoundedSourceInput(input);
  const ctor = {};
  let body;
  await session.run(() => body = (async () => {
    ctor.explicit_undefined = await attempt(() => new BoundedUpdateSetSource(session, parsed, undefined));
    ctor.object_third = await attempt(() => new BoundedUpdateSetSource(session, parsed, {}));
    ctor.null_third = await attempt(() => new BoundedUpdateSetSource(session, parsed, null));
    ctor.fourth_argument = await attempt(() => Reflect.construct(BoundedUpdateSetSource, [session, parsed, undefined, undefined]));
    // Same session after the rejections: one more payload charge is metered exactly once.
    const before = session.stats().payload_bytes;
    ctor.post_rejection_charge = await attempt(() => session.chargePayload('x'));
    ctor.post_rejection_payload = session.stats().payload_bytes - before;
  })()).catch(e => { ctor.run_error = e?.code ?? String(e); });
  let timer;
  const late = new Promise(done => { timer = setTimeout(done, BODY_WAIT_MS, true); });
  if (await Promise.race([Promise.resolve(body).then(() => false, () => false), late])) ctor.body_unsettled = true;
  clearTimeout(timer);
  checks.source_constructor = ctor;
  if (ctor.explicit_undefined?.threw) reasons.push('explicit_undefined_rejected');
  for (const k of ['object_third', 'null_third', 'fourth_argument'])
    if (ctor[k]?.code !== 'invalid_input') reasons.push('source_extra_argument_accepted');
  if (ctor.post_rejection_charge?.threw || ctor.post_rejection_payload !== 1) reasons.push('post_rejection_accounting_lost');
  if (ctor.run_error || ctor.body_unsettled) reasons.push('normal_session_failed');
  return result('SL17', reasons, checks);
}
