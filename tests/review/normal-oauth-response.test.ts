import { afterEach, expect, it, vi } from 'vitest';
import { BoundedReadSession } from '../../src/servicenow/bounded-read.js';

// Replaces the fake-lane cases ACK-05 and ACK-07 on the normal path: one field of a valid OAuth response changes at a time.
const path = '/api/now/table/sys_update_set?sysparm_limit=1';
const opened: BoundedReadSession[] = []; let sequence = 0;
afterEach(() => { opened.splice(0).forEach(s => s.close()); });
function setup(change: Record<string, unknown> = {}) {
  const fetcher = vi.fn<typeof fetch>(async url => new URL(String(url)).pathname === '/oauth_token.do'
    ? Response.json({ access_token: 'PRIVATE_TOKEN', expires_in: 3600, ...change }) : Response.json({ result: [] }));
  const session = new BoundedReadSession({ instanceUrl: 'https://fake.invalid',
    oauth: { clientId: `CLIENT_${sequence++}`, clientSecret: 'PRIVATE_SECRET' } }, { fetch: fetcher });
  opened.push(session); return { session, fetcher };
}

it.each([{}, { token_type: 'Bearer' }])('accepts a valid OAuth response and continues to the read: %j', async change => {
  const { session, fetcher } = setup(change);
  await expect(session.get(path)).resolves.toEqual({ result: [] });
  expect(fetcher).toHaveBeenCalledTimes(2);
  expect(new Headers(fetcher.mock.calls[1][1]?.headers).get('Authorization')).toBe('Bearer PRIVATE_TOKEN');
});
it.each([['ACK-05', { access_token: '' }], ['ACK-07', { token_type: 'mac' }]])('stops before any read on an invalid OAuth response (%s)', async (_id, change) => {
  const { session, fetcher } = setup(change);
  await expect(session.get(path)).rejects.toMatchObject({ code: 'authentication_failed', message: 'authentication_failed' });
  expect(session.reviewRunStatus()).toMatchObject({ state: 'stopped', auth_ready: false, ready_generation: 0,
    primary: { stage: 'authentication', code: 'authentication_failed' } });
  await expect(session.get(path)).rejects.toMatchObject({ code: 'authentication_failed' });
  expect(fetcher).toHaveBeenCalledTimes(1);
});
