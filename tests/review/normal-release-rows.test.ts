import { afterEach, expect, it, vi } from 'vitest';
import { ServiceNowClient } from '../../src/servicenow/client.js';
import { withBoundedUpdateSetSource, type BoundedUpdateSetSource, type ReleaseDecision } from '../../src/review/bounded-source.js';
import { createReviewInstanceBinding } from '../../src/servicenow/review-release-config.js';

// Replaces ACK-10, ACK-14, ACK-15, ACK-29 and OU14 on the normal resolveRelease path.
const url = 'https://example.service-now.com', id = 'a'.repeat(32);
const json = (body: unknown) => new Response(JSON.stringify(body));
const parent = { sys_id: id, state: 'in progress', application: 'global', sys_updated_on: '2026-10-17', sys_mod_count: '0' };
const assertion = () => ({ instance_id: 'dev', assertion: { family: 'Australia', instance_binding: createReviewInstanceBinding('dev', url),
  asserted_at: '2026-10-16T00:00:00Z', expires_at: '2026-10-18T00:00:00Z' } });
const client = (release?: unknown) => new ServiceNowClient({ instanceUrl: url, authMode: 'per-user', perUserBearerToken: 'one',
  oauth: { clientId: '', clientSecret: '' }, reviewReleaseConfig: release });
const clock = () => vi.useFakeTimers({ now: new Date('2026-10-17T05:00:00Z') });
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });
async function resolve(body: unknown, release: unknown, check: (d: ReleaseDecision, s: BoundedUpdateSetSource) => unknown) {
  clock(); const fetcher = vi.fn().mockResolvedValueOnce(json({ result: parent })).mockResolvedValueOnce(json(body));
  await withBoundedUpdateSetSource(client(release), { update_set_sys_id: id }, async s => {
    await s.readParent(); await check(await s.resolveRelease(), s);
  }, { fetch: fetcher });
  // Neither the decision nor a refused metadata read may add a request.
  expect(fetcher).toHaveBeenCalledTimes(2);
}
async function refused(d: ReleaseDecision, s: BoundedUpdateSetSource, reason: string) {
  expect(d.release_match).toBe('unknown'); expect(d.instance_release).toMatchObject({ source: 'none', family: null, reason });
  expect(d).not.toHaveProperty('permit');
  await expect(s.listMetadata(undefined as never)).rejects.toMatchObject({ code: 'release_not_admitted' });
}

it('treats a single null row as an unavailable observation and issues no permit (ACK-10)', () =>
  resolve({ result: [{ build_name: null }] }, undefined, (d, s) => refused(d, s, 'observation_unavailable')));
it.each([['no setting', undefined], ['a valid operator setting', assertion()]])(
  'does not adopt a decision or permit written in the response body, with %s (ACK-29)', (_name, release) =>
    resolve({ release_match: 'matched', instance_release: { family: 'Australia' }, permit: {} }, release,
      (d, s) => refused(d, s, 'observation_incomplete')));
it('normalizes the build name and drops unexpected columns (ACK-14)', () =>
  resolve({ result: [{ build_name: ' australia ', node_address: 'PRIVATE_ADDRESS', certificate: 'PRIVATE_CERTIFICATE' }] }, undefined, d => {
    expect(d.release_match).toBe('matched');
    expect(d.instance_release).toMatchObject({ source: 'sys_cluster_state.build_name', family: 'Australia', raw_buildname: 'australia' });
    expect(JSON.stringify(d)).not.toContain('PRIVATE');
  }));
it('uses the operator setting for a complete empty 200 and says that it may be stale (ACK-15)', () =>
  resolve({ result: [] }, assertion(), d => {
    expect(d.release_match).toBe('matched');
    expect(d.instance_release).toMatchObject({ source: 'operator_config', resolution_status: 'asserted', family: 'Australia' });
    expect(d.limitations).toEqual(['release_operator_asserted', 'release_not_observed', 'release_config_may_be_stale', 'release_observation_unavailable']);
  }));

// OU14: toISOString runs once when the session starts and once for the observation. The second call cancels, then throws.
it('reports the cancellation, not a later clock failure, when both happen during the observation (OU14)', async () => {
  clock(); const controller = new AbortController(), original = Date.prototype.toISOString; let calls = 0;
  vi.spyOn(Date.prototype, 'toISOString').mockImplementation(function (this: Date) {
    if (++calls === 2) { controller.abort(Error('PRIVATE_CANCEL')); throw Error('PRIVATE_CLOCK'); }
    return original.call(this);
  });
  const fetcher = vi.fn().mockResolvedValueOnce(json({ result: parent })).mockResolvedValueOnce(json({ result: [{ build_name: 'Australia' }] }));
  await expect(withBoundedUpdateSetSource(client(), { update_set_sys_id: id }, async s => { await s.readParent(); return s.resolveRelease(); },
    { fetch: fetcher, signal: controller.signal })).rejects.toMatchObject({ code: 'cancelled', message: 'cancelled' });
  expect(fetcher).toHaveBeenCalledTimes(2); expect(calls).toBe(2); expect(vi.getTimerCount()).toBe(0);
});
