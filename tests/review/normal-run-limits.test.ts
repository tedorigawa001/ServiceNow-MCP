import { afterEach, expect, it, vi } from 'vitest';
import { ServiceNowClient } from '../../src/servicenow/client.js';
import { withBoundedUpdateSetSource } from '../../src/review/bounded-source.js';
import type { BoundedReadOptions } from '../../src/servicenow/bounded-read.js';

// Replaces ACK-23..28, ACK-37, SA-18 and ND-17 on the normal path. Every run uses the same credentials,
// so a run that keeps its admission slot makes the next one fail with review_busy.
const id = 'a'.repeat(32);
const parent = { sys_id: id, state: 'in progress', application: 'global', sys_updated_on: '2026-10-17', sys_mod_count: '0' };
type Purpose = 'parent' | 'release';
const purpose = (url: unknown): Purpose => new URL(String(url)).pathname === '/api/now/table/sys_cluster_state' ? 'release' : 'parent';
const answer = (p: Purpose) => new Response(JSON.stringify({ result: p === 'parent' ? parent : [{ build_name: 'Australia' }] }));
const healthy = () => vi.fn<typeof fetch>(async url => answer(purpose(url)));
const run = (fetcher: typeof fetch, options: Omit<BoundedReadOptions, 'fetch'> = {}) =>
  withBoundedUpdateSetSource(new ServiceNowClient({ instanceUrl: 'https://example.service-now.com', authMode: 'per-user',
    perUserBearerToken: 'one', oauth: { clientId: '', clientSecret: '' } }), { update_set_sys_id: id },
  async s => { await s.readParent(); return (await s.resolveRelease()).release_match; }, { ...options, fetch: fetcher });
async function admitsNext() { await expect(run(healthy())).resolves.toBe('matched'); expect(vi.getTimerCount()).toBe(0); }
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });

it.each([['parent', 1], ['release', 2]] as const)('cancels a pending %s read, leaves no timer and admits the next run (ACK-23, ACK-24)', async (stalled, requests) => {
  vi.useFakeTimers(); const controller = new AbortController(); let started!: () => void;
  const dispatched = new Promise<void>(r => { started = r; });
  const fetcher = vi.fn<typeof fetch>(url => {
    if (purpose(url) !== stalled) return Promise.resolve(answer(purpose(url)));
    started(); return new Promise<Response>(() => {});
  });
  const checked = expect(run(fetcher, { signal: controller.signal })).rejects.toMatchObject({ code: 'cancelled', message: 'cancelled' });
  await dispatched; controller.abort(Error('PRIVATE_REASON')); await checked;
  expect(fetcher).toHaveBeenCalledTimes(requests); expect(vi.getTimerCount()).toBe(0);
  await admitsNext();
});
it.each(['totalBytes', 'responseBytes'] as const)('stops at the lowered %s cap and admits the next run (ACK-25, ACK-26)', async cap => {
  vi.useFakeTimers(); const fetcher = healthy();
  await expect(run(fetcher, { limits: { [cap]: 1 } })).rejects.toMatchObject({ code: 'receive_budget_exceeded' });
  expect(fetcher).toHaveBeenCalledTimes(1); await admitsNext();
});
it.each([[4, 0], [5, 1]])('keeps the final four requests at a cap of %i and admits the next run (ACK-27, ACK-28)', async (requests, dispatched) => {
  vi.useFakeTimers(); const fetcher = healthy();
  await expect(run(fetcher, { limits: { requests } })).rejects.toMatchObject({ code: 'request_budget_exceeded' });
  expect(fetcher).toHaveBeenCalledTimes(dispatched); await admitsNext();
});
// Only the monotonic clock reaches the deadline here, so the 60000 ms deadline timer is still armed when the run stops.
it('stops at exactly the deadline after dispatch and leaves no timer (ACK-37)', async () => {
  vi.useFakeTimers(); let elapsed = 0; vi.spyOn(performance, 'now').mockImplementation(() => elapsed);
  const fetcher = vi.fn<typeof fetch>(url => new Promise(resolve => { setTimeout(() => resolve(answer(purpose(url))), 1000); }));
  const checked = expect(run(fetcher)).rejects.toMatchObject({ code: 'deadline_exceeded' });
  await vi.advanceTimersByTimeAsync(1); expect(fetcher).toHaveBeenCalledTimes(1);
  elapsed = 60000; await vi.advanceTimersByTimeAsync(1000); await checked;
  expect(fetcher).toHaveBeenCalledTimes(1); expect(vi.getTimerCount()).toBe(0);
});
it('refuses an already cancelled run before any request, leaves no timer and admits the next run (SA-18, ND-17)', async () => {
  vi.useFakeTimers(); const controller = new AbortController(), fetcher = healthy(); controller.abort(Error('PRIVATE_REASON'));
  await expect(run(fetcher, { signal: controller.signal })).rejects.toMatchObject({ code: 'cancelled', message: 'cancelled' });
  expect(fetcher).not.toHaveBeenCalled(); expect(vi.getTimerCount()).toBe(0);
  await admitsNext();
});
