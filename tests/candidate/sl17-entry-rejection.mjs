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
// For ED01/ED04/ED05/ED07 (approved 2026-11-25) the rejected third values also include the old creation objects
// (key object/undefined/null, seven callbacks, the whole old creation type) and false/0/'', each by `new` and by `Reflect.construct`; an object with
// counting getters and a counting Proxy must be rejected unread (`source_creation_read`); no callback may run
// (`source_callback_invoked`), and the rejection must be the candidate's own BoundedReadError
// (`source_rejection_class_mismatch`). Accounting has its own runs, apart from the judgement of the arguments (approved
// 2026-11-25): a healthy run charges two bytes and then one (`healthy_accounting_mismatch`); a second run starts the
// same way, makes every rejection, compares C/G/P and the readable status and construction diagnostics across them
// (`rejection_accounting_changed`, `rejection_state_changed`) and then charges one byte, which must change C/G/P as in
// the healthy run; both sessions must be closed and released afterwards (`post_rejection_close_incomplete`). The charge
// after the rejections is compared by its change, not by the final value, so a row that raises a value during the
// rejections keeps one reason. Reservations are not compared: they exist only in the preparation path. "Not read" and
// "not called" hold for the inputs used here.
// For gap ag (approved 2026-11-26) the accounting run judges its own rejections too, with counters of its own: each must be
// the candidate's own BoundedReadError with `invalid_input`, and no callback may run and nothing may be read, with the
// reasons of the judgement run, so a row that breaks a rejection in both runs keeps one reason.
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
const CALLBACKS = ['check', 'take', 'takeStatus', 'rejectStatus', 'capture', 'observeReleaseUtc', 'acceptReleaseObservation'];
const OLD_KEYS = { key_object: () => ({}), key_undefined: () => undefined, key_null: () => null };
const SCALARS = { false_third: false, zero_third: 0, empty_third: '' };

/** A value read for comparison; a failed read is kept as its code, so it never equals a successful one. */
function seen(fn) {
  try { return JSON.stringify(fn()); } catch (e) { return `failed:${e?.code ?? String(e)}`; }
}
/** The readable run status (its budget is compared separately) and construction diagnostics. */
const stateOf = session => seen(() => {
  const { budget, ...status } = session.reviewRunStatus();
  return { status, construction: session.constructionStatus() };
});

/** Call synchronously; report the thrown code, whether a value (or thenable) came back, and drain it. */
async function attempt(fn, ErrorClass) {
  let value, error;
  try { value = fn(); } catch (e) { error = e; }
  const thenable = !!value && typeof value.then === 'function';
  if (thenable) await Promise.resolve(value).catch(() => undefined);
  return { code: error?.code, threw: error !== undefined, returned: value !== undefined, thenable, state: value?.state,
    own_class: ErrorClass && error !== undefined ? error instanceof ErrorClass : undefined };
}

const stats = (requests, received_bytes, payload_bytes) => JSON.stringify({ requests, received_bytes, payload_bytes });
/** C/G/P as one string in a fixed order; a failed read is kept as its code. */
const accountingOf = session => seen(() => {
  const s = session.stats();
  return { requests: s.requests, received_bytes: s.received_bytes, payload_bytes: s.payload_bytes };
});
/** The change of C/G/P between two reads, or undefined when one of them failed. */
function change(before, after) {
  try {
    const [a, b] = [JSON.parse(before), JSON.parse(after)];
    return stats(b.requests - a.requests, b.received_bytes - a.received_bytes, b.payload_bytes - a.payload_bytes);
  } catch { return undefined; }
}
/** Run `work` inside the session; a failed run and a body that does not finish are recorded. */
async function inRun(session, record, work) {
  let body;
  await session.run(() => body = work()).catch(e => { record.run_error = e?.code ?? String(e); });
  let timer;
  const late = new Promise(done => { timer = setTimeout(done, BODY_WAIT_MS, true); });
  if (await Promise.race([Promise.resolve(body).then(() => false, () => false), late])) record.body_unsettled = true;
  clearTimeout(timer);
}
/** Closed and released after its run; the class's own charge is used, so a replaced one cannot hide an open session. */
function closeOf(session, SessionClass) {
  const c = (() => { try { return session.constructionStatus(); } catch (e) { return { error: e?.code ?? String(e) }; } })();
  let refused = false;
  try { SessionClass.prototype.chargePayload.call(session, 'y'); } catch { refused = true; }
  const resources = Object.fromEntries(['registered_owner', 'core', 'admission'].map(k => [k, c.resources?.[k]?.state]));
  return { state: c.state, teardown: c.teardown, resources, refused, error: c.error,
    ok: c.state === 'closed' && c.teardown === 'confirmed' && Object.values(resources).every(s => s === 'released') && refused };
}

export async function check(root, { stage } = {}) {
  if (stage !== 'A' && stage !== 'full') throw new Error('SL17 needs an explicit stage: A or full');
  const reasons = [], checks = {};
  for (const rel of ['dist/servicenow/bounded-read.js', 'dist/review/bounded-source.js', 'dist/servicenow/client.js'])
    if (!exists(root, rel)) return result('SL17', ['required_session_missing'], checks);
  const mod = rel => import(pathToFileURL(join(root, ...rel.split('/'))).href);
  const { BoundedReadSession, BoundedReadError } = await mod('dist/servicenow/bounded-read.js');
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
  if (typeof BoundedReadError !== 'function') return result('SL17', [...reasons, 'required_session_missing'], checks);
  // C07-B source constructor arguments and the accounting, inside normal sessions that never dispatch.
  const open = token => new ServiceNowClient(snapshot({ perUserBearerToken: token }))
    .createBoundedReadSession({ fetch: async () => { throw new Error('no dispatch in SL17'); } });
  const parsed = parseBoundedSourceInput(input);
  /** Counters of one run: the callbacks called, the getters read and the Proxy traps hit. */
  const counters = () => ({ calls: Object.fromEntries(CALLBACKS.map(n => [n, 0])), getters: 0, traps: 0 });
  /** Every rejection in a fixed order; the fourth argument comes last (AP5-MT66 stops the session there). */
  const rejectionsIn = (session, count) => {
    const creation = key => ({ key, ...Object.fromEntries(CALLBACKS.map(n => [n, () => { count.calls[n]++; return {}; }])) });
    const getters = Object.defineProperties({}, Object.fromEntries(['key', ...CALLBACKS].map(n =>
      [n, { enumerable: true, get() { count.getters++; return undefined; } }])));
    const trapped = new Proxy({}, Object.fromEntries(['get', 'has', 'ownKeys', 'getOwnPropertyDescriptor', 'getPrototypeOf'].map(n =>
      [n, (...args) => { count.traps++; return Reflect[n](...args); }])));
    const make = third => () => attempt(() => new BoundedUpdateSetSource(session, parsed, third()), BoundedReadError);
    const forward = third => () => attempt(() => Reflect.construct(BoundedUpdateSetSource, [session, parsed, third()]), BoundedReadError);
    const both = (name, third) => [[name, make(third)], [`${name}_forwarded`, forward(third)]];
    return [
      ...both('object_third', () => ({})), ...both('null_third', () => null),
      ...Object.entries(OLD_KEYS).flatMap(([name, key]) => both(name, () => creation(key()))),
      ...Object.entries(SCALARS).flatMap(([name, value]) => both(name, () => value)),
      ...both('getter_third', () => getters), ...both('proxy_third', () => trapped),
      ['fourth_argument', () => attempt(() => Reflect.construct(BoundedUpdateSetSource, [session, parsed, undefined, undefined]), BoundedReadError)],
      ['fourth_argument_direct', () => attempt(() => new BoundedUpdateSetSource(session, parsed, undefined, undefined), BoundedReadError)],
    ];
  };
  // Healthy run first: the same start and the same charge, without a rejection.
  const healthy = {}, healthySession = open('CANDIDATE_CHECK_ONLY_C');
  await inRun(healthySession, healthy, async () => {
    healthySession.chargePayload('ab');
    healthy.before = accountingOf(healthySession);
    healthy.charge = await attempt(() => healthySession.chargePayload('x'));
    healthy.after = accountingOf(healthySession);
  });
  healthy.close = closeOf(healthySession, BoundedReadSession);
  // The judgement of the arguments.
  const ctorCount = counters(), ctor = {}, session = open('CANDIDATE_CHECK_ONLY_A'), rejections = rejectionsIn(session, ctorCount);
  await inRun(session, ctor, async () => {
    ctor.explicit_undefined = await attempt(() => new BoundedUpdateSetSource(session, parsed, undefined));
    ctor.explicit_undefined_forwarded = await attempt(() => Reflect.construct(BoundedUpdateSetSource, [session, parsed, undefined]));
    for (const [name, run] of rejections) ctor[name] = await run();
  });
  ctor.callbacks = { ...ctorCount.calls };
  ctor.creation_reads = { getters: ctorCount.getters, traps: ctorCount.traps };
  // The accounting across the same rejections, in its own session; the rejections are judged there too (ag).
  const accountingCount = counters(), accounting = { rejections: {} }, accountingSession = open('CANDIDATE_CHECK_ONLY_B');
  const accountingRejections = rejectionsIn(accountingSession, accountingCount);
  await inRun(accountingSession, accounting, async () => {
    accountingSession.chargePayload('ab');
    accounting.before = accountingOf(accountingSession);
    accounting.state_before = stateOf(accountingSession);
    for (const [name, run] of accountingRejections) {
      const r = await run();
      accounting.rejections[name] = { code: r.code, own_class: r.own_class };
    }
    accounting.after = accountingOf(accountingSession);
    accounting.state_after = stateOf(accountingSession);
    accounting.charge = await attempt(() => accountingSession.chargePayload('x'));
    accounting.final = accountingOf(accountingSession);
  });
  accounting.callbacks = { ...accountingCount.calls };
  accounting.creation_reads = { getters: accountingCount.getters, traps: accountingCount.traps };
  accounting.close = closeOf(accountingSession, BoundedReadSession);
  checks.healthy = healthy; checks.source_constructor = ctor; checks.accounting = accounting;

  if (ctor.explicit_undefined?.threw || ctor.explicit_undefined_forwarded?.threw) reasons.push('explicit_undefined_rejected');
  // A rejection that was never reached (the body ended early) is not a rejection. Both runs are judged alike.
  for (const [seenIn, list] of [[ctor, rejections], [accounting.rejections, accountingRejections]]) {
    for (const [k] of list) {
      if (seenIn[k]?.code !== 'invalid_input') reasons.push('source_extra_argument_accepted');
      else if (!seenIn[k].own_class) reasons.push('source_rejection_class_mismatch');
    }
  }
  for (const run of [ctor, accounting]) {
    if (Object.values(run.callbacks).some(n => n !== 0)) reasons.push('source_callback_invoked');
    if (run.creation_reads.getters || run.creation_reads.traps) reasons.push('source_creation_read');
  }
  const healthyChange = change(healthy.before, healthy.after);
  if (healthy.before !== stats(0, 0, 2) || healthyChange !== stats(0, 0, 1) || healthy.charge?.threw) reasons.push('healthy_accounting_mismatch');
  if (accounting.before !== stats(0, 0, 2) || accounting.before !== accounting.after) reasons.push('rejection_accounting_changed');
  if (!accounting.state_before || accounting.state_before !== accounting.state_after || accounting.state_before.startsWith('failed:'))
    reasons.push('rejection_state_changed');
  if (accounting.charge?.threw || change(accounting.after, accounting.final) !== stats(0, 0, 1)) reasons.push('post_rejection_accounting_lost');
  if (!healthy.close.ok || !accounting.close.ok) reasons.push('post_rejection_close_incomplete');
  if ([healthy, ctor, accounting].some(r => r.run_error || r.body_unsettled)) reasons.push('normal_session_failed');
  return result('SL17', reasons, checks);
}
