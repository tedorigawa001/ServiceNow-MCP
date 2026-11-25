// AP5-SL09 (P+, PK01/02 normal binding; also the ED06 positive control): through the real client
// factory and the normal two-argument source, parent → release → matched → metadata binds the same
// source/Permit/port and registered owner, meters bytes, and closes everything.
// Adapted from the prepared ED06 development fixture; runs against the extracted candidate only,
// with a synthetic fetch that answers three fixed GETs. Missing source kernel follows AP5-MT32.
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { exists, result } from './lib.mjs';

const updateSet = 'a'.repeat(32);
const version = { sys_updated_on: '2026-11-20 00:00:00', sys_mod_count: '0' };
const parent = { sys_id: updateSet, state: 'in progress', application: 'global', ...version };
const releaseRows = [{ build_name: 'Australia' }];
const row = { sys_id: 'b'.repeat(32), update_set: updateSet, name: 'Synthetic candidate row', type: 'sys_script',
  action: 'INSERT_OR_UPDATE', ...version };
const origin = 'https://candidate-sl09.invalid';
const bytes = r => new TextEncoder().encode(JSON.stringify({ result: r }));

const matches = (actual, expected) => Object.entries(expected).every(([k, v]) =>
  v && typeof v === 'object' && !Array.isArray(v) ? matches(actual?.[k], v) : isDeepStrictEqual(actual?.[k], v));

/** A run status without its remaining time. */
export function withoutClock(status) {
  if (!status?.budget) return status;
  const { remaining_ms, ...budget } = status.budget;
  return { ...status, budget };
}

export async function check(root) {
  const reasons = [], checks = {};
  if (!exists(root, 'dist/servicenow/review-kernel/source-values.js')) return result('SL09', ['required_source_kernel_missing'], checks);
  for (const rel of ['dist/servicenow/client.js', 'dist/review/bounded-source.js'])
    if (!exists(root, rel)) return result('SL09', ['required_session_missing'], checks);
  const mod = rel => import(pathToFileURL(join(root, ...rel.split('/'))).href);
  const { ServiceNowClient } = await mod('dist/servicenow/client.js');
  const { BoundedUpdateSetSource, parseBoundedSourceInput } = await mod('dist/review/bounded-source.js');

  const fixed = [
    { path: `/api/now/table/sys_update_set/${updateSet}`, body: bytes(parent) },
    { path: '/api/now/table/sys_cluster_state', body: bytes(releaseRows) },
    { path: '/api/now/table/sys_update_xml', body: bytes([row]) },
  ];
  const paths = [];
  const syntheticFetch = async (request, init) => {
    const url = new URL(request instanceof Request ? request.url : request);
    const next = fixed[paths.length];
    paths.push(url.pathname);
    if (!next || url.origin !== origin || url.pathname !== next.path || init?.method !== 'GET') throw new Error('unexpected request in SL09');
    return new Response(next.body, { headers: { 'content-type': 'application/json' } });
  };
  const client = new ServiceNowClient({ instanceUrl: origin, authMode: 'per-user', perUserBearerToken: 'CANDIDATE_CHECK_ONLY',
    oauth: { clientId: 'unused', clientSecret: 'unused' } });
  const session = client.createBoundedReadSession({ fetch: syntheticFetch });
  let run;
  try {
    run = await session.run(async () => {
      const source = new BoundedUpdateSetSource(session, parseBoundedSourceInput({ update_set_sys_id: updateSet }));
      await source.readParent();
      const release = await source.resolveRelease();
      if (release.release_match !== 'matched') throw new Error('normal input did not match');
      const metadata = await source.listMetadata(release.permit);
      return { source, permit: release.permit, metadata, metered: session.stats() };
    });
  } catch (e) {
    checks.run_error = e?.code ?? String(e);
    return result('SL09', ['normal_binding_failed'], checks);
  }
  const metered = { requests: 3, received_bytes: fixed.reduce((n, f) => n + f.body.byteLength, 0), payload_bytes: 0 };
  checks.metadata = run.metadata; checks.metered = run.metered; checks.paths = paths;
  if (!isDeepStrictEqual(run.metadata, { rows: [row], metadata_seen: 1, truncated: false })) reasons.push('normal_metadata_mismatch');
  if (!isDeepStrictEqual(run.metered, metered) || !isDeepStrictEqual(session.stats(), metered)) reasons.push('normal_accounting_mismatch');
  if (!isDeepStrictEqual(paths, fixed.map(f => f.path))) reasons.push('normal_request_order_mismatch');
  const construction = session.constructionStatus(), status = session.reviewRunStatus();
  // The remaining time is a clock value and stays out of the record (ED07).
  checks.construction = construction; checks.run_status = withoutClock(status);
  if (!matches(construction, { state: 'closed', sealed: true, teardown: 'confirmed', primary: null,
    resources: { registered_owner: { state: 'released', releases: 1 }, core: { state: 'released', releases: 1 },
      admission: { state: 'released', releases: 1 } } })) reasons.push('normal_close_incomplete');
  if (!matches(status, { state: 'closed', auth_ready: false, ready_generation: 1, source_claim: 'claimed', evidence_issuance: 'disabled' }))
    reasons.push('normal_run_status_mismatch');
  const after = await run.source.listMetadata(run.permit).then(() => 'resolved', e => e?.code);
  checks.after_close = after;
  if (after !== 'closed') reasons.push('source_usable_after_close');

  // Near normal control (ED06 support): a Permit from another source/session must not unlock
  // metadata. A fresh session reaches its own `matched` release; the foreign Permit is then
  // rejected before any metadata request.
  const foreignPaths = [];
  const foreignFetch = async (request, init) => {
    const url = new URL(request instanceof Request ? request.url : request);
    const next = fixed[foreignPaths.length];
    foreignPaths.push(url.pathname);
    if (!next || foreignPaths.length > 2 || url.pathname !== next.path || init?.method !== 'GET') throw new Error('unexpected request in SL09 foreign control');
    return new Response(next.body, { headers: { 'content-type': 'application/json' } });
  };
  const other = client.createBoundedReadSession({ fetch: foreignFetch });
  const foreign = await other.run(async () => {
    const source = new BoundedUpdateSetSource(other, parseBoundedSourceInput({ update_set_sys_id: updateSet }));
    await source.readParent();
    const release = await source.resolveRelease();
    if (release.release_match !== 'matched') throw new Error('foreign control did not match');
    return source.listMetadata(run.permit).then(() => 'resolved', e => e?.code ?? String(e));
  }).catch(e => `run:${e?.code ?? String(e)}`);
  checks.foreign_permit = { outcome: foreign, paths: foreignPaths };
  if (foreign === 'resolved' || foreignPaths.length !== 2) reasons.push('foreign_permit_accepted');
  return result('SL09', reasons, checks);
}
