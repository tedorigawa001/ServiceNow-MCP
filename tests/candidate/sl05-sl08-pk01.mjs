// AP5-SL05..SL08 (P+, PK01/PK01-03): canonical accounting, normal GET, typed dispatch controls and
// normal preparation on the extracted candidate. Ported from the packaged compiled fixtures
// (compiled-canonical-budget, compiled-canonical-session, compiled-typed-dispatch). Each slot runs
// in its own process (run.mjs), so the global I/O guards below stay inside that slot.
import assert from 'node:assert/strict';
import { exists, importFrom, probe, result } from './lib.mjs';

const KERNELS = ['dist/servicenow/review-canonical-budget', 'dist/servicenow/review-canonical-bootstrap-budget'];
const snapshot = () => ({ instanceUrl: 'https://synthetic.invalid', authMode: 'per-user', perUserBearerToken: 'PRIVATE',
  oauth: { clientId: 'unused' } });

/** SL05: canonical/bootstrap kernels shipped; single C/G/P; final-four reservation and return. */
export async function sl05(root) {
  const reasons = [], checks = {};
  if (!exists(root, `${KERNELS[0]}.js`)) return result('SL05', ['required_canonical_kernel_missing'], checks);
  const missing = KERNELS.flatMap(k => ['.js', '.d.ts', '.js.map', '.d.ts.map'].map(s => k + s)).filter(f => !exists(root, f));
  if (missing.length) { reasons.push('required_canonical_kernel_missing'); checks.missing = missing; }
  globalThis.fetch = () => { throw Error('I/O forbidden'); };
  const { createCanonicalReviewBudget } = await importFrom(root, `${KERNELS[0]}.js`);
  await probe(reasons, checks, 'pure_accounting', 'canonical_accounting_mismatch', () => {
    const { writer, view } = createCanonicalReviewBudget({ clock: { remainingMs: () => 60000 } });
    writer.dispatch(); writer.chunk(7); writer.payload('日本');
    assert.deepEqual(view.stats(), { requests: 1, received_bytes: 7, payload_bytes: 6 });
    assert.deepEqual(view.lease.read(), { requests: 1, received_bytes: 7, payload_bytes: 6, remaining_ms: 60000 });
    writer.stop('evidence_binding_mismatch'); writer.stop('cancelled');
    assert.equal(view.failure(), 'internal_review_error');
    assert.equal(view.diagnostic().primary.internal, 'evidence_binding_mismatch');
    assert.equal(view.diagnostic().evidence_issuance, 'disabled');
    assert.deepEqual(Object.keys(view.lease), ['read']);
  });
  await probe(reasons, checks, 'same_core_reservation', 'canonical_reservation_mismatch', () => {
    const core = createCanonicalReviewBudget({ clock: { remainingMs: () => 60000 } });
    const port = core.construction.takeBootstrapAccounting();
    port.reserve(); port.dispatch(50250); port.chunk(9);
    assert.deepEqual(core.view.stats(), { requests: 1, received_bytes: 9, payload_bytes: 0 });
    assert.equal(port.reserved(), 4); assert(!Object.hasOwn(core.view, 'construction'));
    port.release(); port.release(); assert.equal(port.reserved(), 0);
    assert.throws(() => core.construction.takeBootstrapAccounting(), /internal_review_error/);
  });
  return result('SL05', reasons, checks);
}

/** SL06: the normal (legacy) GET through an injected fetch is charged, reported and closed. */
export async function sl06(root) {
  const reasons = [], checks = {};
  if (!exists(root, 'dist/servicenow/bounded-read.js')) return result('SL06', ['required_session_missing'], checks);
  const { BoundedReadSession } = await importFrom(root, 'dist/servicenow/bounded-read.js');
  globalThis.fetch = () => { throw Error('Network forbidden'); };
  await probe(reasons, checks, 'normal_get', 'normal_get_mismatch', async () => {
    let calls = 0;
    const s = new BoundedReadSession(snapshot(), { fetch: async () => { calls++; return new Response('{}'); } });
    try {
      await s.get('/api/now/table/sys_update_set?sysparm_limit=1'); s.chargePayload('日本');
      assert.deepEqual(s.stats(), { requests: 1, received_bytes: 2, payload_bytes: 6 });
      for (const name of ['requests', 'receivedBytes', 'payloadBytes']) assert(!Object.hasOwn(s, name));
      assert.deepEqual({ ...s.reviewRunStatus().budget, remaining_ms: 0 }, { requests: 1, received_bytes: 2, payload_bytes: 6, remaining_ms: 0 });
      assert.equal(s.reviewRunStatus().evidence_issuance, 'disabled'); assert.equal(calls, 1);
    } finally { await s.close(); }
    assert.equal(s.reviewRunStatus().state, 'closed');
  });
  return result('SL06', reasons, checks);
}

/** SL07: typed dispatch controls (shape rejection, synchronous throw, Promise rejection, same-budget G). */
export async function sl07(root) {
  const reasons = [], checks = {};
  const mods = ['dist/servicenow/review-canonical-bootstrap-budget.js', 'dist/servicenow/review-native-adapter.js', 'dist/servicenow/review-native-body.js'];
  if (mods.some(m => !exists(root, m))) return result('SL07', ['required_typed_dispatch_missing'], checks);
  const { createCanonicalBootstrapBudget } = await importFrom(root, mods[0]);
  const { createInjectedNativeReaderOwner } = await importFrom(root, mods[1]);
  const { createInjectedNativeBodyLane } = await importFrom(root, mods[2]);
  globalThis.fetch = () => { throw Error('Network forbidden'); };
  const window = { purpose: 'parent', ordinal: 1, io_floor_ms: 50250, cleanup_floor_ms: 50000 };
  const schedule = (ms, wake) => { const t = setTimeout(wake, ms); return () => clearTimeout(t); };
  for (const mode of ['shape', 'throw', 'reject']) {
    await probe(reasons, checks, `typed_${mode}`, 'typed_control_mismatch', async () => {
      const b = createCanonicalBootstrapBudget({ clock: { remainingMs: () => 60000 } }); b.accounting.reserve(); let calls = 0;
      const owner = createInjectedNativeReaderOwner({ fake_io: true, deadline_ms: 60000, budget: b.lease,
        beforeDispatch: r => { b.accounting.dispatch(r.io_floor_ms); },
        dispatch() { calls++; assert.equal(b.lease.read().requests, 1); if (mode === 'throw') throw Error('PRIVATE'); return Promise.reject(Error('PRIVATE')); },
        schedule });
      const r = await owner.acquire(mode === 'shape' ? { ...window, extra: true } : window);
      assert.equal(r.ok, false); assert.equal(calls, mode === 'shape' ? 0 : 1); assert.equal(b.lease.read().requests, calls);
      b.accounting.release();
    });
  }
  await probe(reasons, checks, 'typed_same_budget', 'typed_control_mismatch', async () => {
    const b = createCanonicalBootstrapBudget({ clock: { remainingMs: () => 60000 } }); b.accounting.reserve();
    const lane = createInjectedNativeBodyLane({ fake_io: true, deadline_ms: 60000, budget: b.lease,
      beforeDispatch: r => { b.accounting.dispatch(r.io_floor_ms); }, dispatch: () => new Response('{}'), schedule },
    { check() {}, charge: n => b.accounting.chunk(n), stop() {}, responseLimit: 4194304 });
    assert.deepEqual((await lane.read(window)).value, {});
    assert.deepEqual({ ...b.lease.read(), remaining_ms: 0 }, { requests: 1, received_bytes: 2, payload_bytes: 0, remaining_ms: 0 });
    assert.equal(lane.diagnostic().evidence_issuance, 'disabled'); b.accounting.release();
  });
  return result('SL07', reasons, checks);
}

/** SL08: omitted-options preparation is synchronous, bound to the initial source, zero C/G/P, closed. */
export async function sl08(root) {
  const reasons = [], checks = {};
  if (!exists(root, 'dist/servicenow/bounded-read.js')) return result('SL08', ['required_session_missing'], checks);
  const { BoundedReadSession } = await importFrom(root, 'dist/servicenow/bounded-read.js');
  globalThis.fetch = () => { throw Error('Network forbidden'); };
  globalThis.Response = class { constructor() { throw Error('Native acquisition forbidden'); } };
  globalThis.ReadableStream = class { constructor() { throw Error('Native acquisition forbidden'); } };
  await probe(reasons, checks, 'normal_preparation', 'normal_preparation_mismatch', () => {
    const bound = BoundedReadSession.prepareNewReviewComposition(snapshot(), { update_set_sys_id: 'a'.repeat(32) });
    assert.equal(typeof bound?.then, 'undefined');
    assert.equal(bound.state, 'constructor_bound'); assert.equal(bound.cleanup, 'closed'); assert.equal(bound.initial_source, 'bound');
    assert.equal(bound.transport_claim, 'claimed'); assert.equal(bound.reserved, 0);
    assert.deepEqual(bound.budget, { requests: 0, received_bytes: 0, payload_bytes: 0 }); assert.equal(bound.ready_generation, 0);
    assert.equal(bound.dispatch, 'unavailable'); assert.equal(bound.evidence_issuance, 'disabled');
    assert(!JSON.stringify(bound).includes('PRIVATE')); assert(!Object.hasOwn(bound, 'source')); assert(!Object.hasOwn(bound, 'lease'));
    return { state: bound.state };
  });
  return result('SL08', reasons, checks);
}
