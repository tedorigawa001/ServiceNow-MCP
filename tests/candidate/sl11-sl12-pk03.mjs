// AP5-SL11 (P+, PK03 value kernel) and AP5-SL12 (P+, PK03 normal time and stop) on the extracted
// candidate. SL11 ports the pure part of the packaged TB-A/TB-B fixtures and never loads the
// session; SL12 drives a normal session through parent -> release -> stop -> close.
// Reason codes follow AP5-MT44..MT48.
import assert from 'node:assert/strict';
import { exists, importFrom, listFiles, read, resolveSpecifier, moduleEdges, probe, result } from './lib.mjs';

const KDIR = 'dist/servicenow/review-kernel';
const KERNEL = ['release-family', 'release-comparison', 'release-observation', 'release-comparison-receipt',
  'release-time-owner', 'release-time-handoff'];

/** Static import closure of a module inside the package. */
function closure(root, start) {
  const pkg = JSON.parse(read(root, 'package.json'));
  const files = new Set(listFiles(root));
  const seen = new Set(), todo = [start];
  while (todo.length) {
    const rel = todo.pop();
    if (seen.has(rel) || !files.has(rel)) continue;
    seen.add(rel);
    for (const e of moduleEdges(read(root, rel)).edges) {
      const t = e.spec === undefined ? null : resolveSpecifier(pkg, rel, e.spec);
      if (t) todo.push(t.path);
    }
  }
  return seen;
}

export async function sl11(root) {
  const reasons = [], checks = {};
  for (const k of KERNEL) {
    if (!exists(root, `${KDIR}/${k}.js`)) reasons.push('required_time_kernel_missing');
    if (!exists(root, `${KDIR}/${k}.d.ts`)) reasons.push('required_time_declaration_missing');
    if (!exists(root, `${KDIR}/${k}.js.map`) || !exists(root, `${KDIR}/${k}.d.ts.map`)) reasons.push('required_time_map_missing');
  }
  if (reasons.includes('required_time_kernel_missing')) return result('SL11', reasons, checks);
  const loaded = [...closure(root, `${KDIR}/release-time-handoff.js`), ...closure(root, `${KDIR}/release-time-owner.js`)];
  checks.pure_closure = [...new Set(loaded)].sort();
  if (loaded.some(f => f.startsWith('dist/servicenow/bounded-read'))) reasons.push('pure_kernel_loads_session');
  const { createReleaseTimeScope } = await importFrom(root, `${KDIR}/release-time-owner.js`);
  const { createReleaseTimeHandoff } = await importFrom(root, `${KDIR}/release-time-handoff.js`);
  await probe(reasons, checks, 'time_scope', 'time_kernel_mismatch', () => {
    const started_at = '2026-11-01T00:00:00.000Z', observed_at = '2026-11-01T00:00:01.000Z';
    const b = Object.freeze({ run: {}, session: {}, source: {}, key: {}, origin: {}, budget: {}, started_at, deadline_ms: 60000 });
    const scope = createReleaseTimeScope(b, () => undefined);
    scope.allocate(b); scope.observe(b, observed_at); const transfer = scope.issue(b); scope.accept(b, transfer);
    assert.deepEqual(scope.inspect().time, { started_at, deadline_ms: 60000, observed_at, last_utc: observed_at });
    scope.discard(b); assert.equal(scope.inspect().time, null); assert.throws(() => scope.accept(b, transfer), /internal_review_error/);
    const cancelled = createReleaseTimeScope(b, () => 'cancelled');
    assert.throws(() => cancelled.allocate(b), /cancelled/); assert.equal(cancelled.inspect().diagnostic.code, 'cancelled');
    assert.equal(cancelled.inspect().time, null);
  });
  await probe(reasons, checks, 'pure_handoff', 'time_kernel_mismatch', () => {
    const S = '2026-11-01T00:00:00.000Z', O = '2026-11-01T00:00:01.000Z';
    const p = Object.freeze({ session: {}, source: {}, key: {}, timing: { started_at: S, deadline_ms: 60000 }, policy: { instanceBinding: 'a'.repeat(64) } }), ack = {};
    let sourceGone = false;
    const bridge = createReleaseTimeHandoff(p, ack, { run: {}, budget: {}, origin: {} },
      { checkSource: () => { assert(!sourceGone); }, checkRun: () => {}, reject: () => { throw Error('internal_review_error'); } });
    bridge.accept(p, bridge.compare(p, bridge.issue(p, ack, [], O))); bridge.handoff(p); bridge.sourceClosed(); sourceGone = true;
    assert.equal(bridge.inspect().upper.time.observed_at, O); assert.equal(bridge.inspect().comparison, null);
    bridge.discard(); assert.equal(bridge.inspect().upper.time, null); assert.throws(() => bridge.handoff(p), /internal_review_error/);
  });
  return result('SL11', reasons, checks);
}

/**
 * The run owner itself is revoked by the normal stop: read right after stop and before close, its
 * status is `stopped` with the stop code as the primary failure. Later effects (metadata refused,
 * release status refused after close) are also produced by the session's own stop check and by
 * close, so they cannot show this link alone (AP5-MT46).
 */
export function ownerRevokedAtStop(status, code = 'cancelled') {
  return !!status && !status.error && status.state === 'stopped' && status.primary?.code === code;
}

export async function sl12(root) {
  const reasons = [], checks = {};
  for (const rel of ['dist/servicenow/client.js', 'dist/review/bounded-source.js', 'dist/servicenow/bounded-read.js'])
    if (!exists(root, rel)) return result('SL12', ['required_session_missing'], checks);
  const { ServiceNowClient } = await importFrom(root, 'dist/servicenow/client.js');
  const { BoundedUpdateSetSource, parseBoundedSourceInput } = await importFrom(root, 'dist/review/bounded-source.js');
  const updateSet = 'a'.repeat(32), origin = 'https://candidate-sl12.invalid';
  const bytes = r => new TextEncoder().encode(JSON.stringify({ result: r }));
  const answers = [bytes({ sys_id: updateSet, state: 'in progress', application: 'global', sys_updated_on: '2026-11-20 00:00:00', sys_mod_count: '0' }),
    bytes([{ build_name: 'Australia' }])];
  let served = 0;
  const fetch = async () => {
    const body = answers[served++];
    if (!body) throw new Error('unexpected request in SL12');
    return new Response(body, { headers: { 'content-type': 'application/json' } });
  };
  const before = Date.now();
  const client = new ServiceNowClient({ instanceUrl: origin, authMode: 'per-user', perUserBearerToken: 'CANDIDATE_CHECK_ONLY',
    oauth: { clientId: 'unused', clientSecret: 'unused' } });
  const session = client.createBoundedReadSession({ fetch });
  const started = session.startedAt, deadline = session.deadlineMs, policy = session.releasePolicy;
  checks.started_at = started; checks.deadline_ms = deadline;
  await probe(reasons, checks, 'normal_time', 'normal_time_origin_changed', () => {
    const t = Date.parse(started);
    assert(Number.isFinite(t) && t >= before - 1000 && t <= Date.now() + 1000, 'startedAt is not the construction time');
    assert(Number.isInteger(deadline) && deadline > 0, 'deadline is not a positive integer');
    assert(policy && typeof policy === 'object', 'release policy not pinned');
  });
  let source, permit, afterStop, statusAtStop;
  await session.run(async () => {
    source = new BoundedUpdateSetSource(session, parseBoundedSourceInput({ update_set_sys_id: updateSet }));
    await source.readParent();
    const release = await source.resolveRelease();
    if (release.release_match !== 'matched') throw new Error('normal input did not match');
    permit = release.permit;
    assert.equal(session.startedAt, started); assert.equal(session.deadlineMs, deadline); assert.equal(session.releasePolicy, policy);
    session.stop('cancelled');
    try {
      const s = session.reviewRunStatus();
      statusAtStop = { state: s?.state, primary: s?.primary ?? null, transport_state: s?.transport_state };
    } catch (e) { statusAtStop = { error: e?.code ?? String(e) }; }
    afterStop = await source.listMetadata(permit).then(() => 'resolved', e => e?.code);
  }).catch(e => { checks.run_error = e?.code ?? String(e); });
  checks.after_stop = afterStop; checks.requests_served = served; checks.status_at_stop = statusAtStop;
  if (afterStop === 'resolved' || served !== 2 || !ownerRevokedAtStop(statusAtStop)) reasons.push('normal_stop_revoke_missing');
  // A request in flight when the session stops: its signal must abort and the read must not succeed.
  // (Signals of requests that already finished are detached by design and are not checked.)
  let inflight, called = false;
  const hanging = (request, init) => new Promise((resolve, reject) => {
    called = true;
    inflight = init?.signal;
    inflight?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')), { once: true });
  });
  const second = client.createBoundedReadSession({ fetch: hanging });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // The whole run is bounded too: if the session waits for the in-flight request on its way out and
  // that request never aborts, the check reports it instead of hanging until the slot window ends.
  const outcome = await Promise.race([second.run(async () => {
    const reader = new BoundedUpdateSetSource(second, parseBoundedSourceInput({ update_set_sys_id: updateSet }));
    const pending = reader.readParent().then(() => 'resolved', e => e?.code ?? String(e));
    for (let i = 0; i < 200 && !called; i++) await wait(10);
    if (!called) return 'request_not_started';
    if (!inflight) return 'request_without_signal';
    second.stop('cancelled');
    return Promise.race([pending, wait(3000).then(() => 'hung')]);
  }).catch(e => `run:${e?.code ?? String(e)}`), wait(5000).then(() => 'run_hung')]);
  checks.inflight_stop = { outcome, called, aborted: !!inflight?.aborted };
  if (!inflight?.aborted || ['hung', 'run_hung', 'request_not_started', 'request_without_signal'].includes(outcome))
    reasons.push('normal_stop_signal_missing');
  if (outcome === 'resolved') reasons.push('normal_stop_revoke_missing');
  await probe(reasons, checks, 'status_after_stop', 'normal_stop_revoke_missing', () => {
    assert.throws(() => source.reviewReleaseStatus(permit));
  });
  await probe(reasons, checks, 'close', 'normal_close_release_missing', () => {
    const c = session.constructionStatus();
    checks.construction = c;
    assert.equal(c.state, 'closed');
    for (const k of ['registered_owner', 'core', 'admission']) assert.equal(c.resources?.[k]?.state, 'released', k);
  });
  await probe(reasons, checks, 'time_stable', 'normal_time_origin_changed', () => {
    assert.equal(session.startedAt, started); assert.equal(session.deadlineMs, deadline); assert.equal(session.releasePolicy, policy);
  });
  return result('SL12', reasons, checks);
}
