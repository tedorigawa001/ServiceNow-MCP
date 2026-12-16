import { afterEach, expect, it, vi } from 'vitest';
import { BoundedReadSession, type BoundedReadOptions } from '../../src/servicenow/bounded-read.js';
import { ServiceNowClient } from '../../src/servicenow/client.js';
import { withBoundedUpdateSetSource } from '../../src/review/bounded-source.js';
import { createReviewInstanceBinding } from '../../src/servicenow/review-release-config.js';

// Replaces the normal-clock part of SP02, SP03, SP14..17 and SP19..22.
const url = 'https://example.service-now.com', id = 'a'.repeat(32), start = Date.parse('2026-10-17T05:00:00.000Z');
const opened: BoundedReadSession[] = [];
afterEach(() => { opened.splice(0).forEach(s => s.close()); vi.restoreAllMocks(); vi.useRealTimers(); });
function open(limits: BoundedReadOptions['limits'], provider?: () => unknown) {
  vi.useFakeTimers({ now: start });
  const session = new BoundedReadSession({ instanceUrl: url, authMode: 'per-user', perUserBearerToken: 'one', oauth: { clientId: '', clientSecret: '' },
    ...(provider ? { reviewReleaseConfigProvider: provider } : {}) }, { limits, fetch: async () => { throw Error('NETWORK_FORBIDDEN'); } });
  opened.push(session); return session;
}

it.each([['SP02', 60000], ['SP03', 10000]])('reads back the deadline that the session was given (%s)', (_id, deadlineMs) => {
  expect(open({ deadlineMs }).deadlineMs).toBe(deadlineMs);
});
it.each([['SP14', -1, 'config_validity_insufficient'], ['SP15', 0, 'config_validity_insufficient'], ['SP16', 1, undefined]])(
  'compares the setting expiry with start + a non-default deadline (%s, %i ms)', (_id, delta, issue) => {
    const provider = vi.fn(() => ({ instance_id: 'dev', assertion: { family: 'Australia', instance_binding: createReviewInstanceBinding('dev', url),
      asserted_at: '2026-10-16T00:00:00Z', expires_at: new Date(start + 10000 + delta).toISOString() } }));
    const session = open({ deadlineMs: 10000 }, provider);
    expect(session.startedAt).toBe(new Date(start).toISOString());
    expect(session.releasePolicy.assertion?.family).toBe('Australia'); expect(session.releasePolicy.issue).toBe(issue);
    expect(provider).toHaveBeenCalledTimes(1);
  });
it('keeps its own copy of the supplied limits (SP17)', () => {
  const limits = { deadlineMs: 10000 }, session = open(limits); limits.deadlineMs = 1;
  expect(session.deadlineMs).toBe(10000); expect(session.remainingMs()).toBe(10000);
});
it.each([['SP19', 0], ['SP20', NaN], ['SP21', Infinity], ['SP22', 60001]])('rejects an out-of-range deadline before any request (%s: %d)', async (_id, deadlineMs) => {
  const fetcher = vi.fn();
  await expect(withBoundedUpdateSetSource(new ServiceNowClient({ instanceUrl: url, authMode: 'per-user', perUserBearerToken: 'one',
    oauth: { clientId: '', clientSecret: '' } }), { update_set_sys_id: id }, s => s.readParent(), { fetch: fetcher, limits: { deadlineMs } }))
    .rejects.toMatchObject({ code: 'invalid_input', message: 'invalid_input' });
  expect(fetcher).not.toHaveBeenCalled();
});
