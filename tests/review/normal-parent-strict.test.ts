import { expect, it, vi } from 'vitest';
import { ServiceNowClient } from '../../src/servicenow/client.js';
import { withBoundedUpdateSetSource } from '../../src/review/bounded-source.js';

// Replaces ACK-17..20 and SA-06 / ND-13 on the normal readParent path.
const id = 'a'.repeat(32);
const parent = { sys_id: id, state: 'in progress', application: 'global', sys_updated_on: '2026-10-31', sys_mod_count: '0' };
const bytes = (value: unknown) => new TextEncoder().encode(JSON.stringify(value));
const client = () => new ServiceNowClient({ instanceUrl: 'https://example.service-now.com', authMode: 'per-user',
  perUserBearerToken: 'one', oauth: { clientId: '', clientSecret: '' } });
async function read(body: Uint8Array) {
  const fetcher = vi.fn(async () => new Response(body));
  try { return { value: await withBoundedUpdateSetSource(client(), { update_set_sys_id: id }, s => s.readParent(), { fetch: fetcher }), fetcher }; }
  catch (error) { return { error, fetcher }; }
}
function rejected(r: Awaited<ReturnType<typeof read>>) {
  expect(r.error).toMatchObject({ code: 'invalid_response', message: 'invalid_response' });
  expect(r.fetcher).toHaveBeenCalledTimes(1);
}
/** A valid parent whose state text holds one invalid UTF-8 byte; only the strict decoder can refuse it. */
function invalidByteInState() {
  const body = bytes({ result: { ...parent, state: 'in_progress' } }), at = new TextDecoder().decode(body).indexOf('in_progress') + 2;
  body[at] = 0xff; return body;
}

it('accepts the exact parent', async () => {
  const r = await read(bytes({ result: parent }));
  expect(r.error).toBeUndefined(); expect(r.value).toEqual(parent); expect(r.fetcher).toHaveBeenCalledTimes(1);
});
it.each([
  ['a foreign sys_id (ACK-17)', { ...parent, sys_id: 'b'.repeat(32) }],
  ['a missing sys_mod_count (ACK-18)', { ...parent, sys_mod_count: undefined }],
  ['an extra script column (ACK-19)', { ...parent, script: 'PRIVATE_BODY' }],
])('rejects %s through readParent', async (_name, result) => rejected(await read(bytes({ result }))));
it('rejects one invalid UTF-8 byte inside an otherwise valid parent (ACK-20, SA-06, ND-13)', async () => {
  const body = invalidByteInState();
  // Guard on the input itself: a lenient decoder would produce a parent of the accepted shape.
  expect(JSON.parse(new TextDecoder().decode(body))).toEqual({ result: { ...parent, state: 'in�progress' } });
  rejected(await read(body));
});
it.each([
  ['the old two-byte input of ACK-20', new Uint8Array([0xc3, 0x28])],
  ['the old one-byte input of SA-06', new Uint8Array([0xff])],
])('still rejects %s', async (_name, body) => rejected(await read(body)));
