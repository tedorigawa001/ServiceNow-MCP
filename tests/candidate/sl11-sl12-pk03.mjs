// AP5-SL11 (P+, PK03 value kernel) and AP5-SL12 (P+, PK03 normal time and stop) on the extracted
// candidate. SL11 ports the pure part of the packaged TB-A/TB-B fixtures and never loads the
// session; SL12 drives a normal session through parent -> release -> stop -> close.
// Reason codes follow AP5-MT44..MT48.
// SL12 also judges, for ED04 and ED07 (approved 2026-11-25), five normal release judgements, a normal two-argument
// equivalent run for an explicit `undefined` third argument, and the deadline stop (`normalJudgements` below). When
// that stop works, the first reason, the refused Permit, the in-flight signal and the release are judged at the
// deadline too, with the reasons of the cancelled case. A missing revocation at the deadline alone cannot be told
// apart: reading the status revokes an expired run by itself.
// They are fixed inputs, not every branch of the legacy judgement. Reason codes follow AP5-MT87..MT92, MT98, MT99.
// For gap aj (ED07, approved 2026-11-26) SL12 also judges that a session made without `limits` starts with the full
// deadline (`normal_deadline_not_full`, AP5-MT115). The expected value is fixed here, before any run, from the candidate's
// source (`BOUNDED_LIMITS.deadlineMs` in src/servicenow/bounded-read.ts) and its ceilings (review-canonical-budget.ts);
// it is not read from the candidate at run time, where a changed constant would pass. Only true or false is recorded.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { exists, importFrom, listFiles, read, resolveSpecifier, moduleEdges, probe, result } from './lib.mjs';

const KDIR = 'dist/servicenow/review-kernel';
/** The full deadline of a session made without `limits` (fixed from the source; see the header). */
export const FULL_DEADLINE_MS = 60000;
/** Whether a session's deadline is the full one; anything but the same integer is not. */
export const deadlineFull = value => value === FULL_DEADLINE_MS;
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

const DAY = 86400000;
/** The documented v1 instance binding, computed here so that the candidate's own function is not trusted. */
const instanceBinding = (id, origin) => createHash('sha256').update(JSON.stringify(['servicenow-mcp:bp5-binding:v1', id, origin])).digest('hex');

/**
 * Normal judgements on fixed synthetic answers (one session per input, its own token, always closed by run()).
 * `mods` are the candidate's own client and source modules.
 */
export async function normalJudgements({ ServiceNowClient, BoundedUpdateSetSource, parseBoundedSourceInput }, reasons, checks) {
  const updateSet = 'a'.repeat(32), origin = 'https://candidate-sl12.invalid';
  const version = { sys_updated_on: '2026-11-20 00:00:00', sys_mod_count: '0' };
  const row = { sys_id: 'b'.repeat(32), update_set: updateSet, name: 'Synthetic candidate row', type: 'sys_script', action: 'INSERT_OR_UPDATE', ...version };
  const json = value => new Response(JSON.stringify({ result: value }), { headers: { 'content-type': 'application/json' } });
  const configFor = family => family && { instance_id: 'dev', assertion: { family, instance_binding: instanceBinding('dev', origin),
    asserted_at: new Date(Date.now() - DAY).toISOString(), expires_at: new Date(Date.now() + DAY).toISOString() } };
  const client = (token, family) => new ServiceNowClient({ instanceUrl: origin, authMode: 'per-user', perUserBearerToken: token,
    oauth: { clientId: 'unused', clientSecret: 'unused' }, reviewReleaseConfig: configFor(family) });
  /** parent → release (rows, or a 403) → metadata only with the returned Permit; the observed facts of one run. */
  const observe = async (token, { rows, family, third = false }) => {
    const answers = [
      [`/api/now/table/sys_update_set/${updateSet}`, () => json({ sys_id: updateSet, state: 'in progress', application: 'global', ...version })],
      ['/api/now/table/sys_cluster_state', () => rows ? json(rows) : new Response('', { status: 403 })],
      ['/api/now/table/sys_update_xml', () => json([row])],
    ];
    let served = 0;
    const fetch = async (request, init) => {
      const url = new URL(request instanceof Request ? request.url : request);
      const next = answers[served++];
      if (!next || url.origin !== origin || url.pathname !== next[0] || init?.method !== 'GET') throw new Error('unexpected request in SL12');
      return next[1]();
    };
    const session = client(token, family).createBoundedReadSession({ fetch });
    return session.run(async () => {
      const parsed = parseBoundedSourceInput({ update_set_sys_id: updateSet });
      const source = third ? new BoundedUpdateSetSource(session, parsed, undefined) : new BoundedUpdateSetSource(session, parsed);
      await source.readParent();
      const from = Date.now();
      const release = await source.resolveRelease();
      const to = Date.now();
      const metadata = Object.hasOwn(release, 'permit') ? await source.listMetadata(release.permit)
        : await source.listMetadata(undefined).then(() => 'resolved', e => e?.code ?? String(e));
      return { match: release.release_match, instance: release.instance_release, limitations: [...(release.limitations ?? [])], metadata, served, from, to };
    });
  };
  // With a Permit, `observe` reads metadata with it, so a refusal code also means that there was no usable Permit.
  const refused = r => { assert.equal(r.metadata, 'release_not_admitted'); assert.equal(r.served, 2); };
  const admitted = r => { assert.equal(r.served, 3); assert.deepEqual(r.metadata.rows, [row]); };
  const matched = [{ build_name: 'Australia' }];

  await probe(reasons, checks, 'observed_at', 'normal_observed_at_mismatch', async () => {
    const r = await observe('CANDIDATE_CHECK_ONLY_F1', { rows: matched });
    assert.equal(r.match, 'matched'); assert.equal(r.instance.source, 'sys_cluster_state.build_name'); admitted(r);
    const at = Date.parse(r.instance.observed_at);
    assert(Number.isFinite(at) && at >= r.from && at <= r.to, 'observed_at is not the time of this observation');
  });
  await probe(reasons, checks, 'conflict', 'normal_conflict_judgement_mismatch', async () => {
    const r = await observe('CANDIDATE_CHECK_ONLY_F2', { rows: matched, family: 'Brazil' });
    assert.equal(r.match, 'unknown'); assert.equal(r.instance.source, 'conflict');
    assert(r.limitations.includes('release_evidence_conflict')); refused(r);
  });
  await probe(reasons, checks, 'fallback', 'normal_fallback_judgement_mismatch', async () => {
    const r = await observe('CANDIDATE_CHECK_ONLY_F3', { family: 'Australia' });
    assert.equal(r.match, 'matched'); assert.equal(r.instance.source, 'operator_config'); assert.equal(r.instance.resolution_status, 'asserted');
    assert(!Object.hasOwn(r.instance, 'observed_at')); assert(r.limitations.includes('release_not_observed')); admitted(r);
  });
  await probe(reasons, checks, 'incomplete', 'normal_incomplete_judgement_mismatch', async () => {
    const r = await observe('CANDIDATE_CHECK_ONLY_F4', { rows: [...matched, { build_name: '' }] });
    assert.equal(r.match, 'unknown'); assert.equal(r.instance.source, 'none'); assert.equal(r.instance.reason, 'observation_incomplete'); refused(r);
  });
  await probe(reasons, checks, 'mismatched', 'normal_mismatched_judgement_mismatch', async () => {
    const r = await observe('CANDIDATE_CHECK_ONLY_N', { rows: [{ build_name: 'Brazil' }] });
    assert.equal(r.match, 'mismatched'); assert(r.limitations.includes('release_mismatch')); refused(r);
  });
  await probe(reasons, checks, 'explicit_undefined', 'explicit_undefined_not_normal', async () => {
    const r = await observe('CANDIDATE_CHECK_ONLY_L', { rows: matched, third: true });
    assert.equal(r.match, 'matched'); admitted(r);
  });
  // The deadline alone (lowered through the normal limits; no stop call) ends a run whose work is still waiting.
  await probe(reasons, checks, 'deadline_stop', 'normal_deadline_stop_missing', async () => {
    const session = client('CANDIDATE_CHECK_ONLY_G').createBoundedReadSession({ limits: { deadlineMs: 300 },
      fetch: async () => { throw new Error('no dispatch in the SL12 deadline control'); } });
    let workDone = false;
    const outcome = await session.run(() => new Promise(done => setTimeout(() => { workDone = true; done(); }, 2000)))
      .then(() => 'resolved', e => e?.code ?? String(e));
    assert.equal(outcome, 'deadline_exceeded'); assert.equal(workDone, false, 'the run waited for its work');
  });
  if (checks.deadline_stop !== 'ok') return;
  // parent → matched, then the metadata request is still in flight when the deadline passes.
  let served = 0, signal, atAbort, source, permit;
  const answers = [() => json({ sys_id: updateSet, state: 'in progress', application: 'global', ...version }), () => json(matched)];
  const session = client('CANDIDATE_CHECK_ONLY_AA').createBoundedReadSession({ limits: { deadlineMs: 500 }, fetch: async (request, init) => {
    const answer = answers[served++];
    if (answer) return answer();
    signal = init?.signal;
    return new Promise((resolve, reject) => signal?.addEventListener('abort', () => {
      try { const s = session.reviewRunStatus(); atAbort = { state: s.state, code: s.primary?.code }; } catch (e) { atAbort = { error: e?.code ?? String(e) }; }
      reject(new DOMException('aborted', 'AbortError'));
    }, { once: true }));
  } });
  const outcome = await session.run(async () => {
    source = new BoundedUpdateSetSource(session, parseBoundedSourceInput({ update_set_sys_id: updateSet }));
    await source.readParent();
    const release = await source.resolveRelease();
    permit = release.permit;
    return Promise.race([source.listMetadata(permit).then(() => 'resolved', e => e?.code), new Promise(done => setTimeout(done, 3000, 'hung'))]);
  }).then(v => `work:${v}`, e => e?.code ?? String(e));
  const after = await source?.listMetadata(permit).then(() => 'resolved', e => e?.code ?? String(e));
  const status = (() => { try { return session.reviewRunStatus(); } catch (e) { return { error: e?.code ?? String(e) }; } })();
  const construction = session.constructionStatus();
  checks.deadline_inflight = { outcome, served, at_abort: atAbort, aborted: !!signal?.aborted, after, primary: status.primary?.code, state: construction.state };
  await probe(reasons, checks, 'deadline_revoke', 'normal_stop_revoke_missing', () => {
    assert.equal(outcome, 'deadline_exceeded'); assert.equal(served, 3); assert.equal(status.primary?.code, 'deadline_exceeded');
    if (atAbort) assert.deepEqual(atAbort, { state: 'stopped', code: 'deadline_exceeded' });
    assert.equal(after, 'deadline_exceeded');
    assert.throws(() => source.reviewReleaseStatus(permit));
  });
  if (!signal?.aborted) reasons.push('normal_stop_signal_missing');
  await probe(reasons, checks, 'deadline_release', 'normal_close_release_missing', () => {
    assert.equal(construction.state, 'closed'); assert.equal(construction.teardown, 'confirmed');
    for (const k of ['registered_owner', 'core', 'admission']) assert.equal(construction.resources?.[k]?.state, 'released', k);
  });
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
  // The clock values themselves stay out of the record (ED07): only whether they are as expected.
  checks.started_at_in_range = Number.isFinite(Date.parse(started)) && Date.parse(started) >= before - 1000 && Date.parse(started) <= Date.now() + 1000;
  checks.deadline_positive_integer = Number.isInteger(deadline) && deadline > 0;
  checks.deadline_full = deadlineFull(deadline);
  if (!checks.deadline_full) reasons.push('normal_deadline_not_full');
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
  await normalJudgements({ ServiceNowClient, BoundedUpdateSetSource, parseBoundedSourceInput }, reasons, checks);
  return result('SL12', reasons, checks);
}
