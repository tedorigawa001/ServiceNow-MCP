import { describe, expect, it } from 'vitest';
import { ServiceNowClient } from '../../src/servicenow/client.js';
import { anyAggregateReviewSchema } from '../../src/review/aggregate-schema.js';
import { BRAZIL_CATALOG_VERSION, CATALOG_VERSION, RULES, UNCONFIRMED_SOURCE_LIMITATION, ruleSourceFor } from '../../src/review/catalog.js';
import { reviewUpdateSetPayload, reviewUpdateSetPayloadV2 } from '../../src/review/payload-review.js';
import { reviewResultSchema } from '../../src/review/result-schema.js';
import { reviewResultV2Schema, type ReviewResultV2 } from '../../src/review/result-schema-v2.js';
import { searchBestPractices } from '../../src/review/search.js';
import { installAdapterReviewScope } from './fixtures/adapter-review-scope.js';

const reviewBoundedUpdateSet = installAdapterReviewScope();
const id = '1'.repeat(32), parent = 'a'.repeat(32), at = '2026-12-16T00:00:00Z', binding = 'b'.repeat(64);
const UNCONFIRMED = ['AU-BR-004', 'AU-BR-005', 'AU-BR-007'];
const BR_PAGE = 'https://www.servicenow.com/docs/r/brazil/api-reference/business-rules-classic/c_BusinessRules.html';
const CL_PAGE = 'https://www.servicenow.com/docs/r/brazil/api-reference/scripts/client-script-best-practices.html';
const QRY_PAGE = 'https://www.servicenow.com/docs/r/brazil/api-reference/scripts/c_UsingGlideRecordToQueryTables.html';
const LOOKUPS = 'Minimize server lookups';
/** One script per confirmed rule, written out so a wrong table entry cannot validate itself. */
const CONFIRMED: [rule: string, context: string, script: string, url: string, section: string][] = [
  ['AU-BR-001', '<when>after</when>', 'current.update();', BR_PAGE, 'Prevent recursive business rules'],
  ['AU-BR-002', '<when>async_always</when>', 'if (current.u_a.changes()) { gs.info("x"); }', BR_PAGE, 'When business rules run（Note）'],
  ['AU-QRY-001', '<when>after</when>', "var gr = new GlideRecord('incident'); gr.addQuery('a', 'LIKE', 'b');", QRY_PAGE, 'Available JavaScript operators（CONTAINS行）'],
  ['AU-QRY-002', '<when>after</when>', "var gr = new GlideRecord('incident'); gr.addQuery('123TEXTQUERY321', 'b');", QRY_PAGE, 'Return records from a table that include a string（Note）'],
  ['AU-CL-002', '<type>onLoad</type>', "function onLoad() { g_form.getReference('a', cb); }", CL_PAGE, LOOKUPS],
  ['AU-CL-003', '<type>onLoad</type>', "function onLoad() { g_form.getReference('a', cb); }", CL_PAGE, LOOKUPS + ' → Retrieve server data using g_scratchpad'],
  ['AU-CL-004', '<type>onLoad</type>', "function onLoad() { var ga = new GlideAjax('A'); ga.getXMLWait(); }", CL_PAGE, LOOKUPS + ' → Retrieve server data using asynchronous GlideAjax'],
  ['AU-CL-005', '<type>onLoad</type>', "function onLoad() { g_form.setValue('a', 'b'); }", CL_PAGE, 'Use the setValue() displayValue parameter for reference fields'],
  ['AU-CL-006', '<type>onLoad</type>', "function onLoad() { g_form.setMandatory('a', true); }", CL_PAGE, 'Use UI policy instead of a client script'],
  ['AU-CL-007', '<type>onLoad</type>', "function onLoad() { document.getElementById('a'); }", CL_PAGE, 'Avoid DOM manipulation'],
  ['AU-CL-008', '<type>onChange</type>', "function onChange(c, o, n, isLoading) { g_form.getReference('a', cb); }", CL_PAGE, 'Run only necessary scripts'],
];
const TITLES: Record<string, string> = { [BR_PAGE]: 'Classic Business rules',
  [CL_PAGE]: 'General guidelines for client script design and processing', [QRY_PAGE]: 'Querying tables in script' };
const payload = (table: string, context: string, script: string) => `<record_update table="${table}"><${table} action="INSERT_OR_UPDATE"><sys_id>${id}</sys_id>`
  + `<sys_scope>global</sys_scope><collection>incident</collection>${context}<script><![CDATA[${script}]]></script></${table}></record_update>`;
const common = (rules: string[], context: string, script: string) => {
  const table = rules[0].startsWith('AU-CL') ? 'sys_script_client' : 'sys_script';
  return { update_set_id: parent, update_xml_sys_id: '2'.repeat(32), name: `${table}_${id}`, payload: payload(table, context, script),
    retrieved_at: at, record_updated_at: at, requested_rule_ids: rules };
};
function review(rules: string[], context: string, script: string, family = 'Brazil'): ReviewResultV2 {
  const outcome = reviewUpdateSetPayloadV2({ ...common(rules, context, script), instance_binding: binding,
    instance_release: { source: 'sys_cluster_state.build_name', resolution_status: 'resolved', family, raw_buildname: family,
      observed_at: at, visibility_scope: 'caller_acl' }, release_limitations: ['release_visible_nodes_only'] });
  if (outcome.status !== 'reviewed') throw Error(outcome.reason);
  return outcome.result;
}
const three = () => review(['AU-BR-001', ...UNCONFIRMED], '<when>before</when>',
  "var shared = 1; current.setAbortAction(true); current.u_a = 1; current.update();");

describe('Brazil release support', () => {
  it('covers the eleven confirmed rules and leaves every other register entry without a Brazil source', () => {
    expect(RULES.map(rule => rule.rule_id).filter(rule => ruleSourceFor(rule, 'Brazil')).sort()).toEqual(CONFIRMED.map(([rule]) => rule).sort());
    for (const release of ['Zurich', 'Yokohama', 'Xanadu', null, 'Brazil Patch 2']) expect(ruleSourceFor('AU-BR-001', release)).toBeNull();
    expect(ruleSourceFor('toString', 'Brazil')).toBeNull();
  });
  it.each(CONFIRMED)('reports %s with its Brazil source', (rule, context, script, url, section) => {
    const result = review([rule], context, script);
    expect(result).toMatchObject({ release_match: 'matched', knowledge_base_version: BRAZIL_CATALOG_VERSION,
      coverage: { evaluated_rule_ids: [rule], skipped_rules: [] } });
    expect(result.limitations).not.toContain(UNCONFIRMED_SOURCE_LIMITATION);
    expect(result.findings.length).toBeGreaterThan(0);
    for (const finding of result.findings) expect(finding.sources).toEqual([expect.objectContaining({ url, section, title: TITLES[url],
      release: 'Brazil', verified_on: '2026-12-16', catalog_version: 'br-register-0.1' })]);
    const australia = review([rule], context, script, 'Australia');
    expect(australia.knowledge_base_version).toBe(CATALOG_VERSION);
    expect(australia.findings.map(f => [f.rule_id, f.line_start, f.sources[0].release])).toEqual(result.findings.map(f => [f.rule_id, f.line_start, 'Australia']));
  });
  it('skips the three unconfirmed rules with the release reason and evaluates them on Australia', () => {
    const result = three();
    expect(result.coverage).toEqual({ requested_rule_ids: ['AU-BR-001', ...UNCONFIRMED], evaluated_rule_ids: ['AU-BR-001'],
      skipped_rules: UNCONFIRMED.map(rule_id => ({ rule_id, reason: 'release_mismatch' })) });
    expect(result.limitations).toContain(UNCONFIRMED_SOURCE_LIMITATION);
    expect(new Set(result.findings.map(f => f.rule_id))).toEqual(new Set(['AU-BR-001']));
    const australia = review(['AU-BR-004', 'AU-BR-005'], '<when>before</when>', 'var shared = 1; current.setAbortAction(true); current.u_a = 1;', 'Australia');
    expect(new Set(australia.findings.map(f => f.rule_id))).toEqual(new Set(['AU-BR-004', 'AU-BR-005']));
    expect(australia.limitations).not.toContain(UNCONFIRMED_SOURCE_LIMITATION);
  });
  it('rejects results that mix releases, registers or unconfirmed rules', () => {
    const brazil = review(['AU-BR-001'], '<when>after</when>', 'current.update();');
    const australia = review(['AU-BR-001'], '<when>after</when>', 'current.update();', 'Australia');
    expect(reviewResultV2Schema.safeParse(brazil).success).toBe(true);
    const rejected = (base: ReviewResultV2, change: (r: ReviewResultV2) => void) => {
      const copy = structuredClone(base); change(copy); return !reviewResultV2Schema.safeParse(copy).success;
    };
    expect(rejected(brazil, r => { r.findings[0].sources = structuredClone(australia.findings[0].sources); })).toBe(true);
    expect(rejected(australia, r => { r.findings[0].sources = structuredClone(brazil.findings[0].sources); })).toBe(true);
    expect(rejected(brazil, r => { r.knowledge_base_version = CATALOG_VERSION; })).toBe(true);
    expect(rejected(australia, r => { r.knowledge_base_version = BRAZIL_CATALOG_VERSION; })).toBe(true);
    for (const key of ['section', 'title', 'url', 'release', 'verified_on', 'catalog_version'] as const) {
      expect(rejected(brazil, r => { Object.assign(r.findings[0].sources[0], { [key]: australia.findings[0].sources[0][key] }); }), key)
        .toBe(brazil.findings[0].sources[0][key] !== australia.findings[0].sources[0][key]);
    }
    expect(rejected(three(), r => { r.coverage.evaluated_rule_ids.push('AU-BR-004'); r.coverage.skipped_rules.shift(); })).toBe(true);
    expect(rejected(three(), r => { r.coverage.skipped_rules[0].reason = 'missing_context'; })).toBe(true);
    expect(rejected(three(), r => { r.limitations = r.limitations.filter(l => l !== UNCONFIRMED_SOURCE_LIMITATION); })).toBe(true);
  });
  it('applies the same register to the version 0.1 result and to an operator assertion', () => {
    const input = common(['AU-BR-001', 'AU-BR-004'], '<when>after</when>', 'var a = 1; current.update();');
    const old = reviewUpdateSetPayload({ ...input, instance_release: { family: 'Brazil', raw_buildname: 'Brazil', source: 'sys_cluster_state.build_name',
      retrieved_at: at, resolution_status: 'resolved', visibility_scope: 'caller_acl' } });
    if (old.status !== 'reviewed') throw Error(old.reason);
    expect(old.result).toMatchObject({ knowledge_base_version: BRAZIL_CATALOG_VERSION, coverage: { evaluated_rule_ids: ['AU-BR-001'] } });
    expect(old.result.findings[0].sources[0].url).toBe(BR_PAGE);
    expect(reviewResultSchema.safeParse({ ...old.result, knowledge_base_version: CATALOG_VERSION }).success).toBe(false);
    const asserted = reviewUpdateSetPayloadV2({ ...input, instance_binding: binding, instance_release: { source: 'operator_config', resolution_status: 'asserted',
      family: 'Brazil', visibility_scope: 'operator_configured', instance_binding: binding, config_version: 'c'.repeat(64),
      asserted_at: '2026-12-15T00:00:00Z', expires_at: '2026-12-17T00:00:00Z' },
    release_limitations: ['release_operator_asserted', 'release_not_observed', 'release_config_may_be_stale', 'release_observation_unavailable'] });
    if (asserted.status !== 'reviewed') throw Error(asserted.reason);
    expect(asserted.result).toMatchObject({ release_match: 'matched', coverage: { evaluated_rule_ids: ['AU-BR-001'] } });
  });
  it.each(['Zurich', 'Yokohama', 'Xanadu'])('still stops on %s without findings', family => {
    expect(review(['AU-BR-001', 'AU-BR-004'], '<when>after</when>', 'current.update();', family)).toMatchObject({ release_match: 'mismatched',
      knowledge_base_version: CATALOG_VERSION, findings: [], coverage: { evaluated_rule_ids: [],
        skipped_rules: [{ rule_id: 'AU-BR-001', reason: 'release_mismatch' }, { rule_id: 'AU-BR-004', reason: 'release_mismatch' }] } });
  });
  it('keeps the development search from presenting Australia sources for Brazil', () => {
    expect(searchBestPractices({ asset_type: 'business_rule', release: 'Brazil' })).toMatchObject({ release_match: 'mismatched', hits: [] });
  });

  const version = { sys_updated_on: '2026-12-01 00:00:00', sys_mod_count: '0' };
  const run = async (rules: string[] | undefined, build: string, name = `sys_script_${id}`, selection?: string) => {
    const row = { sys_id: '3'.repeat(32), update_set: parent, name, action: 'INSERT_OR_UPDATE', ...version };
    const fetcher: typeof fetch = async raw => {
      const url = new URL(String(raw));
      const result = url.pathname.includes('/sys_update_set/') ? { sys_id: parent, state: 'in progress', application: 'global', ...version }
        : url.pathname.endsWith('/sys_cluster_state') ? [{ build_name: build }]
          : url.searchParams.get('sysparm_fields')?.includes('payload') ? [{ ...row, payload: payload('sys_script', '<when>before</when>', 'var a = 1; current.update();') }]
            : [{ ...row, type: 't' }];
      return new Response(JSON.stringify({ result }));
    };
    const client = new ServiceNowClient({ instanceUrl: 'https://example.service-now.com', authMode: 'per-user',
      perUserBearerToken: 'synthetic-private-token', oauth: { clientId: '', clientSecret: '' } });
    const outcome = await reviewBoundedUpdateSet(client, { update_set_sys_id: parent, ...(rules ? { requested_rule_ids: rules } : {}),
      ...(selection ? { selection_mode: selection } : {}) }, { fetch: fetcher });
    if (outcome.isError) throw Error(outcome.error.code);
    return outcome.result;
  };
  it.each([undefined, 'review_targets'])('completes a default aggregate review of a Brazil instance (%s)', async selection => {
    const result = await run(undefined, 'Brazil', undefined, selection);
    expect(result).toMatchObject({ release_match: 'matched', versions: { knowledge_base: BRAZIL_CATALOG_VERSION },
      counts: { reviewed: 1, findings: 1 }, coverage: { skipped_rules: [], analysis_complete: true } });
    expect(result.limitations).not.toContain(UNCONFIRMED_SOURCE_LIMITATION);
    expect(anyAggregateReviewSchema.safeParse({ ...result, versions: { ...result.versions, knowledge_base: CATALOG_VERSION } }).success).toBe(false);
  });
  // One run per test: each starts its own worker.
  const needsLimitation = (result: Awaited<ReturnType<typeof run>>) => {
    expect(result.limitations).toContain(UNCONFIRMED_SOURCE_LIMITATION);
    expect(anyAggregateReviewSchema.safeParse({ ...result, limitations: result.limitations.filter(l => l !== UNCONFIRMED_SOURCE_LIMITATION) }).success).toBe(false);
  };
  it('reports unconfirmed rules on the aggregate of a reviewed Business Rule', async () => {
    const result = await run(['AU-BR-001', 'AU-BR-005'], 'Brazil');
    expect(result).toMatchObject({ counts: { reviewed: 1, findings: 1 }, coverage: { analysis_complete: false } });
    needsLimitation(result);
  });
  it('reports unconfirmed rules even when no Business Rule was collected', async () => {
    const result = await run(['AU-BR-005'], 'Brazil', 'sys_dictionary_incident_u_demo');
    expect(result.counts).toMatchObject({ reviewed: 0, not_applicable: 1 });
    needsLimitation(result);
  });
  it('does not add the limitation to an Australia aggregate', async () => {
    expect((await run(['AU-BR-001', 'AU-BR-005'], 'Australia')).limitations).not.toContain(UNCONFIRMED_SOURCE_LIMITATION);
  });
});
