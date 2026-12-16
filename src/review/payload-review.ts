/** Offline BP-3 candidate validation. No network, execution, code excerpts or current-record lookup. */
import { parse } from 'acorn';
import { z } from 'zod';
import { RULES, UNCONFIRMED_SOURCE_LIMITATION, knowledgeBaseVersionFor, matchCatalogRelease, ruleSourceFor, type AssetType } from './catalog.js';
import { reviewResultSchema, type ReviewResult } from './result-schema.js';
import { extractReviewXml, ExtractionError, XML_LIMITS } from './update-xml.js';
import { analyzeScopedCandidates, AnalysisLimitError } from './scope-analysis.js';
import { requiredFollowUp, COMMON_FOLLOW_UP_CODES, type FollowUpContext } from './follow-up-catalog.js';
import { bp5RuleIdsSchema, checkReleaseEvidence, releaseEvidenceStructure, releaseMatchForEvidence,
  reviewResultV2Schema, type ReviewResultV2, type ReleaseEvidence } from './result-schema-v2.js';

const id = z.string().regex(/^[a-f0-9]{32}$/);
const inputSchema = z.strictObject({
  update_set_id: id, update_xml_sys_id: id,
  name: z.string().regex(/^[a-z][a-z0-9_]*_[a-f0-9]{32}$/).max(120),
  payload: z.string().max(XML_LIMITS.payload_bytes), retrieved_at: z.iso.datetime(),
  record_updated_at: z.iso.datetime().nullable(),
  instance_release: z.object({ family: z.string().max(40).nullable(), raw_buildname: z.string().max(40).nullable(),
    source: z.literal('sys_cluster_state.build_name'), retrieved_at: z.iso.datetime().nullable(),
    resolution_status: z.enum(['resolved', 'unknown']), visibility_scope: z.literal('caller_acl') }).strict(),
  requested_rule_ids: z.array(z.enum(RULES.map(rule => rule.rule_id) as [string, ...string[]])).min(1).max(27)
    .refine(ids => new Set(ids).size === ids.length),
});
const inputV2Schema = inputSchema.omit({ instance_release: true }).extend({
  instance_binding: z.string().regex(/^[a-f0-9]{64}$/), instance_release: releaseEvidenceStructure,
  requested_rule_ids: bp5RuleIdsSchema.refine(ids => new Set(ids).size === ids.length),
  release_limitations: z.array(z.enum(['release_visible_nodes_only', 'release_operator_asserted', 'release_not_observed',
    'release_config_may_be_stale', 'release_observation_unavailable', 'release_unknown', 'release_mismatch',
    'release_evidence_conflict', 'not_configured', 'observation_unavailable', 'config_expired',
    'config_validity_insufficient', 'config_binding_mismatch', 'observation_incomplete', 'observation_inconsistent',
    'observation_limit'])).max(20),
});
type Outcome<T> = { poc_only: true; status: 'rejected'; reason: string } | { poc_only: true; status: 'reviewed'; result: T };
type Ast = { type: string; start: number; end: number; loc: { start: { line: number }; end: { line: number } }; [key: string]: unknown };
const node = (value: unknown): value is Ast => !!value && typeof value === 'object' && 'type' in value;
function memberName(value: unknown): string | null {
  if (!node(value) || value.type !== 'MemberExpression' || !node(value.property)) return null;
  return !value.computed && value.property.type === 'Identifier' ? String(value.property.name)
    : value.computed && value.property.type === 'Literal' && typeof value.property.value === 'string' ? value.property.value : null;
}
const isIdentifier = (value: unknown, name: string) => node(value) && value.type === 'Identifier' && value.name === name;

export function reviewUpdateSetPayload(raw: unknown) { return reviewPayload(raw, 'constant'); }

/** Internal BP-5 adapter: preserves observed/asserted provenance; never resolves release itself. */
export function reviewUpdateSetPayloadV2(raw: unknown) { return reviewPayload(raw, 'constant', true); }

/** Historical bp3-0.3 profile: no constant evaluation. */
export function reviewUpdateSetPayloadContextual(raw: unknown) { return reviewPayload(raw, 'contextual'); }

/** Scoped output profile for fixed v0.2 artifact reproduction; shares current extraction/detection. */
export function reviewUpdateSetPayloadScoped(raw: unknown) { return reviewPayload(raw, 'scoped'); }

/** Frozen syntactic engine for historical BP-4 baselines, not the current default. */
export function reviewUpdateSetPayloadLegacy(raw: unknown) { return reviewPayload(raw, 'legacy'); }

type Profile = 'legacy' | 'scoped' | 'contextual' | 'constant';
function reviewPayload(raw: unknown, mode: Profile): Outcome<ReviewResult>;
function reviewPayload(raw: unknown, mode: Profile, bp5: true): Outcome<ReviewResultV2>;
function reviewPayload(raw: unknown, mode: Profile, bp5 = false): Outcome<ReviewResult | ReviewResultV2> {
  const reject = (reason: string) => ({ poc_only: true as const, status: 'rejected' as const, reason });
  const parsed = bp5 ? inputV2Schema.safeParse(raw) : inputSchema.safeParse(raw);
  if (!parsed.success) return reject('invalid_input'); // Never expose validation input or code.
  const input = parsed.data;
  const v2 = 'instance_binding' in input ? input : undefined;
  if (v2 && checkReleaseEvidence(v2.instance_release, v2.retrieved_at, v2.instance_binding, v2.release_limitations).length) return reject('invalid_input');
  let asset: ReturnType<typeof extractReviewXml>;
  try { asset = extractReviewXml(input.payload, input.name); }
  catch (error) { return reject(error instanceof ExtractionError ? error.reason : 'invalid_xml'); }
  const types: Record<string, AssetType> = { sys_script: 'business_rule', sys_script_client: 'client_script',
    sys_script_include: 'script_include', sys_ws_operation: 'scripted_rest_resource', sysauto_script: 'server_script' };
  const assetType = types[asset.table];
  if (input.requested_rule_ids.some(ruleId => !RULES.find(rule => rule.rule_id === ruleId)!.asset_types.includes(assetType))) return reject('rule_asset_mismatch');
  const releaseMatch = v2 ? releaseMatchForEvidence(v2.instance_release)
    : input.instance_release.resolution_status === 'unknown' ? 'unknown' : matchCatalogRelease(input.instance_release.family);
  const family = input.instance_release.family;
  const result: Omit<ReviewResult, 'instance_release'> & { instance_release: ReviewResult['instance_release'] | ReleaseEvidence } = {
    schema_version: 'bp-review-0.1', poc_only: true, knowledge_base_version: knowledgeBaseVersionFor(family),
    ruleset_version: mode === 'legacy' ? 'bp3-0.1' : mode === 'scoped' ? 'bp3-0.2' : mode === 'contextual' ? 'bp3-0.3' : 'bp3-0.4', reviewed_at: input.retrieved_at, review_status: 'partial', code_return_mode: 'none',
    target: { target_version: 'update_set_payload', asset_type: assetType, asset_table: asset.table,
      asset_sys_id: asset.sys_id, sys_scope: asset.sys_scope, field: 'script', code_hash: asset.code_hash,
      retrieved_at: input.retrieved_at, record_updated_at: input.record_updated_at,
      update_set_id: input.update_set_id, update_xml_sys_id: input.update_xml_sys_id, payload_hash: asset.payload_hash },
    instance_release: input.instance_release, release_match: releaseMatch,
    coverage: { requested_rule_ids: input.requested_rule_ids, evaluated_rule_ids: [], skipped_rules: [] },
    limitations: ['source_approval_pending', 'candidate_detection_only', 'execution_path_not_verified',
      ...(v2 ? v2.release_limitations : ['release_evidence_caller_supplied'])], findings: [],
  };
  if (mode !== 'legacy') result.limitations.push('bounded_intra_function_analysis', 'interprocedural_analysis_not_performed', 'dynamic_member_analysis_not_performed');
  if (mode === 'constant') {
    result.limitations = result.limitations.filter(l => l !== 'dynamic_member_analysis_not_performed');
    result.limitations.push('bounded_constant_evaluation', 'dynamic_member_analysis_partial');
  }
  if (asset.active === 'false') result.limitations.push('inactive_asset');
  const supported = new Set(['AU-BR-001', 'AU-BR-002', 'AU-CL-004']);
  const queryEnabled = mode === 'constant' && assetType === 'business_rule' && input.requested_rule_ids.includes('AU-QRY-001');
  const fullTextEnabled = mode === 'constant' && assetType === 'business_rule' && input.requested_rule_ids.includes('AU-QRY-002');
  if (fullTextEnabled) {
    supported.add('AU-QRY-002');
    result.limitations.push('fulltext_br_only', 'fulltext_query_subset', 'fulltext_index_configuration_not_verified', 'fulltext_encoded_syntax_not_verified');
  }
  const bindingsEnabled = mode === 'constant' && assetType === 'business_rule' && input.requested_rule_ids.includes('AU-BR-004');
  const abortEnabled = mode === 'constant' && assetType === 'business_rule' && input.requested_rule_ids.includes('AU-BR-005');
  const displayEnabled = mode === 'constant' && assetType === 'business_rule' && input.requested_rule_ids.includes('AU-BR-007');
  const uiPolicyEnabled = mode === 'constant' && assetType === 'client_script' && input.requested_rule_ids.includes('AU-CL-006');
  const lookupEnabled = mode === 'constant' && assetType === 'client_script' && input.requested_rule_ids.includes('AU-CL-002');
  const onChangeEnabled = mode === 'constant' && assetType === 'client_script' && input.requested_rule_ids.includes('AU-CL-008');
  const onLoadEnabled = mode === 'constant' && assetType === 'client_script' && input.requested_rule_ids.includes('AU-CL-003');
  const domEnabled = mode === 'constant' && assetType === 'client_script' && input.requested_rule_ids.includes('AU-CL-007');
  const setValueEnabled = mode === 'constant' && assetType === 'client_script' && input.requested_rule_ids.includes('AU-CL-005');
  if (setValueEnabled) {
    supported.add('AU-CL-005');
    result.limitations.push('setvalue_client_script_only', 'setvalue_two_argument_subset', 'setvalue_reference_type_not_verified', 'setvalue_display_value_availability_not_verified', 'setvalue_ui_compatibility_not_verified');
  }
  if (domEnabled) {
    supported.add('AU-CL-007');
    result.limitations.push('dom_client_script_only', 'dom_api_subset', 'dom_standard_ui_ownership_not_verified', 'dom_ui_compatibility_not_verified');
  }
  if (onLoadEnabled) {
    supported.add('AU-CL-003');
    result.limitations.push('onload_client_script_only', 'onload_data_availability_not_verified', 'onload_data_exposure_not_verified', 'onload_input_analysis_subset');
    if (asset.client_type === 'onLoad') result.limitations.push('onload_event_payload_onload');
  }
  if (onChangeEnabled) {
    supported.add('AU-CL-008');
    result.limitations.push('onchange_client_script_only', 'onchange_loading_intent_not_verified', 'onchange_guard_subset', 'onchange_ui_compatibility_not_verified');
    if (asset.client_type === 'onChange') result.limitations.push('onchange_event_payload_onchange');
  }
  if (lookupEnabled) {
    supported.add('AU-CL-002');
    result.limitations.push('client_lookup_client_script_only', 'client_lookup_necessity_not_verified', 'client_lookup_ui_compatibility_not_verified', 'client_lookup_api_subset');
  }
  if (uiPolicyEnabled) {
    supported.add('AU-CL-006');
    result.limitations.push('ui_policy_client_script_only', 'ui_policy_suitability_not_verified', 'ui_policy_ui_compatibility_not_verified', 'ui_policy_api_subset');
  }
  if (displayEnabled) {
    supported.add('AU-BR-007');
    result.limitations.push('display_before_display_only', 'display_field_metadata_not_verified', 'display_persistence_not_verified');
  }
  if (abortEnabled) {
    supported.add('AU-BR-005');
    result.limitations.push('abort_before_br_only', 'abort_bounded_order_analysis', 'abort_other_business_rules_not_analyzed');
  }
  if (bindingsEnabled) supported.add('AU-BR-004');
  if (queryEnabled) supported.add('AU-QRY-001');
  if (queryEnabled) {
    result.ruleset_version = 'bp3-0.5';
    result.limitations.push('query_like_br_only', 'query_like_literal_operator_only');
  }
  if (bindingsEnabled) {
    result.ruleset_version = 'bp3-0.6';
    result.limitations.push('br_declared_variables_only', 'br_cross_asset_collisions_not_verified');
  }
  if (abortEnabled) result.ruleset_version = 'bp3-0.7';
  if (displayEnabled) result.ruleset_version = 'bp3-0.8';
  if (uiPolicyEnabled) result.ruleset_version = 'bp3-0.9';
  if (lookupEnabled) result.ruleset_version = 'bp3-0.10';
  if (onChangeEnabled) result.ruleset_version = 'bp3-0.11';
  if (onLoadEnabled) result.ruleset_version = 'bp3-0.12';
  if (domEnabled) result.ruleset_version = 'bp3-0.13';
  if (setValueEnabled) result.ruleset_version = 'bp3-0.14';
  if (fullTextEnabled) result.ruleset_version = 'bp3-0.15';
  // Normalize persisted BR choice values only on the current engine path.
  // Keep the historical engine's context contract unchanged for frozen baselines.
  const when = mode === 'legacy' ? asset.when
    : asset.when === 'async_always' || asset.when === 'async' ? 'async'
      : asset.when === 'before_display' ? 'display'
        : asset.when === 'before' || asset.when === 'after' ? asset.when : null;
  for (const rule_id of input.requested_rule_ids) {
    const reason = releaseMatch !== 'matched' ? releaseMatch === 'unknown' ? 'release_unknown' : 'release_mismatch'
      : !supported.has(rule_id) ? 'unsupported' : !ruleSourceFor(rule_id, family) ? 'release_mismatch'
        : rule_id === 'AU-BR-002' && !['before', 'after', 'async', 'display'].includes(when ?? '') ? 'missing_context'
          : rule_id === 'AU-BR-005' && when !== 'before' ? 'missing_context'
            : rule_id === 'AU-BR-007' && asset.when !== 'before_display' ? 'missing_context'
              : rule_id === 'AU-CL-008' && asset.client_type !== 'onChange' ? 'missing_context'
                : rule_id === 'AU-CL-003' && asset.client_type !== 'onLoad' ? 'missing_context' : null;
    if (reason) result.coverage.skipped_rules.push({ rule_id, reason });
    else result.coverage.evaluated_rule_ids.push(rule_id);
  }
  if (releaseMatch !== 'matched') result.limitations.push(releaseMatch === 'unknown' ? 'release_unknown' : 'release_mismatch');
  else if (result.coverage.skipped_rules.some(skip => skip.reason === 'release_mismatch')) result.limitations.push(UNCONFIRMED_SOURCE_LIMITATION);
  if (result.coverage.evaluated_rule_ids.length) {
    let ast: Ast;
    try { ast = parse(asset.code, { ecmaVersion: 2022, sourceType: 'script', locations: true }) as unknown as Ast; }
    catch { return reject('javascript_parse_failed'); }
    const reportedAborts = new WeakSet<Ast>();
    const evaluates = (ruleId: string) => result.coverage.evaluated_rule_ids.includes(ruleId);
    const appendFinding = (entry: Ast, ruleId: string, context?: FollowUpContext) => {
      if (!evaluates(ruleId)) return;
      if ((mode === 'contextual' || mode === 'constant') && context?.kind === 'workflow_suppression'
        && !result.limitations.includes('workflow_suppression_relation_not_verified')) result.limitations.push('workflow_suppression_relation_not_verified');
      if ((mode === 'contextual' || mode === 'constant') && context?.kind === 'synchronous_ajax' && context.receiver_unresolved
        && !result.limitations.includes('synchronous_ajax_receiver_unresolved')) result.limitations.push('synchronous_ajax_receiver_unresolved');
      const rule = RULES.find(rule => rule.rule_id === ruleId)!;
      const source = ruleSourceFor(ruleId, family)!; // Only rules with a confirmed source are evaluated.
      result.findings.push({ rule_id: ruleId, category: ['AU-CL-002', 'AU-CL-008', 'AU-CL-003', 'AU-CL-005'].includes(ruleId) ? 'performance' : ['AU-BR-004', 'AU-CL-006', 'AU-CL-007'].includes(ruleId) ? 'maintainability' : 'correctness', severity: 'info', confidence: 'low',
        verification_status: 'candidate', field: 'script', line_start: entry.loc.start.line, line_end: entry.loc.end.line,
        issue: ruleId === 'AU-QRY-002' ? context?.kind === 'fulltext_query' && context.method === 'encoded_query'
          ? '固定addEncodedQuery：全文検索設定の確認候補' : '2引数addQuery：全文検索設定の確認候補'
          : ruleId === 'AU-CL-005' ? '2引数setValue：参照列型・表示値の確認候補'
          : ruleId === 'AU-CL-003' ? context?.kind === 'onload_timing' && context.timing === 'static'
          ? 'onLoad照会：定数入力のタイミング確認候補' : context?.kind === 'onload_timing' && context.timing === 'runtime'
            ? 'onLoad照会：実行時入力への依存確認候補' : 'onLoad照会：入力情報不足の確認候補' : rule.title,
        impact: '構文上の候補。業務影響・到達可能性は未確認。', applicability: rule.applicability,
        recommendation: ruleId === 'AU-QRY-002' ? '対象テーブルの索引・検索設定と検索要件、受信側とクエリ構文を確認する。索引の有無・検索成功/失敗・違反を断定せず、索引作成やクエリ変更は自動実行しない。'
          : ruleId === 'AU-CL-005' ? '対象列が参照型か、既知で正しい表示値が利用可能か、クリア等の業務意図・実際の通信・UI制約を確認する。2引数だけで違反や追加通信を断定せず、表示値取得だけの照会追加・3引数への自動置換はしない。'
          : ruleId === 'AU-CL-007' ? '受信側の由来・標準UIと自作DOMの所有範囲・対応UI・公開GlideForm API等の代替を確認する。DOM操作を一律違反とせず、自動削除・置換はしない。'
          : ruleId === 'AU-CL-003' ? context?.kind === 'onload_timing' && context.timing === 'static'
          ? '入力は限定解析で定数と分類したが、結果の可用性・鮮度・業務意図と公開範囲を確認する。scratchpadへの移行を一律推奨せず、機密情報追加や自動移行はしない。'
          : context?.kind === 'onload_timing' && context.timing === 'runtime'
            ? 'フォーム等の実行時入力と鮮度要件を確認し、動的取得を維持する適否を検討する。scratchpad移行を一律推奨せず、機密情報追加や自動移行はしない。'
            : '入力や設定経路の情報が不足している。可用性・鮮度・公開範囲を確認するまで、scratchpad移行や動的取得の必要性を断定しない。'
          : ruleId === 'AU-CL-008' ? 'フォーム読込時にも照会が必要か、isLoading等のガード・処理順・業務意図を確認する。必要な読込時処理を違反と断定せず、returnやガードを自動追加しない。'
          : ruleId === 'AU-CL-002' ? '照会頻度・必要列・既存のクライアントデータ・業務上の必要性とUI制約を確認する。不要と断定せず、scratchpadや非同期GlideAjaxの適否を検討し、自動削除・置換や機密データ追加はしない。'
          : ruleId === 'AU-CL-006' ? 'UI Policyで表現できるか、複雑な処理・実行順・UI制約を確認する。スクリプトを一律違反と断定せず、自動移行や制御削除はしない。'
          : ruleId === 'AU-BR-007' ? '表示目的の変更か、永続保存が必要かを確認する。表示用の書込み自体を違反と断定せず、自動update追加や変更削除はしない。'
          : ruleId === 'AU-BR-005' ? '中止後の処理が必要な後処理か、副作用を伴うかを確認する。継続を違反やreturn不足と断定せず、自動return追加はしない。'
          : ruleId === 'AU-BR-004' ? '関数内へ閉じる可否と、意図した共有・利用側との互換性・名前衝突を確認する。共有文脈でも自動除外や自動ラップはしない。'
          : '根拠節の適用条件・例外と、実行経路・受信オブジェクト・変数の束縛を確認する。',
        required_follow_up: mode === 'contextual' || mode === 'constant' ? requiredFollowUp(ruleId, context) : [...COMMON_FOLLOW_UP_CODES],
        sources: [{ source_id: source.source_id, title: source.title, url: source.url, section: source.section,
          release: source.release, verified_on: source.verified_on, retrieved_at: null, content_hash: null,
          snapshot_id: null, catalog_version: source.catalog_version, summary: rule.title }], verification_evidence: [] });
    };
    if (mode !== 'legacy') {
      try {
        analyzeScopedCandidates(ast, when, (entry, ruleId, context) => {
          appendFinding(entry, ruleId, context);
          if (result.findings.length > 100) throw new ExtractionError('finding_limit');
        }, { allowDeclaredEntry: assetType === 'business_rule', constants: mode === 'constant',
          ...(fullTextEnabled ? { fullText: {
            unresolved: () => { if (!result.limitations.includes('fulltext_query_unresolved')) result.limitations.push('fulltext_query_unresolved'); },
            report: (entry: Ast, method: 'add_query' | 'encoded_query') => {
              if (!result.limitations.includes(`fulltext_${method}`)) result.limitations.push(`fulltext_${method}`);
              appendFinding(entry, 'AU-QRY-002', { kind: 'fulltext_query', method });
              if (result.findings.length > 100) throw new ExtractionError('finding_limit');
            },
          } } : {}),
          ...(setValueEnabled ? { setValue: {
            unresolved: () => { if (!result.limitations.includes('setvalue_receiver_unresolved')) result.limitations.push('setvalue_receiver_unresolved'); },
            report: (entry: Ast) => {
              appendFinding(entry, 'AU-CL-005');
              if (result.findings.length > 100) throw new ExtractionError('finding_limit');
            },
          } } : {}),
          ...(domEnabled ? { dom: {
            unresolved: () => { if (!result.limitations.includes('dom_receiver_unresolved')) result.limitations.push('dom_receiver_unresolved'); },
            report: (entry: Ast, scope: 'document_scope' | 'created_subtree') => {
              if (!result.limitations.includes(`dom_${scope}`)) result.limitations.push(`dom_${scope}`);
              appendFinding(entry, 'AU-CL-007', { kind: 'dom_scope', scope });
              if (result.findings.length > 100) throw new ExtractionError('finding_limit');
            },
          } } : {}),
          ...(queryEnabled ? { query: { unresolved: () => {
            if (!result.limitations.includes('query_like_unresolved')) result.limitations.push('query_like_unresolved');
          } } } : {}),
          ...(bindingsEnabled && evaluates('AU-BR-004') ? { bindings: { declared: (entry: Ast) => {
            const context = asset.collection === 'global' ? 'br_global_table_shared_context'
              : asset.collection === null ? 'br_table_context_unknown' : 'br_non_global_table_context';
            if (!result.limitations.includes(context)) result.limitations.push(context);
            appendFinding(entry, 'AU-BR-004');
            if (result.findings.length > 100) throw new ExtractionError('finding_limit');
          }, dynamic: () => {
            if (!result.limitations.includes('br_dynamic_scope_unresolved')) result.limitations.push('br_dynamic_scope_unresolved');
          } } } : {}),
          ...(abortEnabled && evaluates('AU-BR-005') ? { abort: { unresolved: () => {
            if (!result.limitations.includes('abort_flow_unresolved')) result.limitations.push('abort_flow_unresolved');
          }, effect: (entry: Ast, effect: string) => {
            if (!result.limitations.includes(effect)) result.limitations.push(effect);
            if (!reportedAborts.has(entry)) { reportedAborts.add(entry); appendFinding(entry, 'AU-BR-005'); }
            if (result.findings.length > 100) throw new ExtractionError('finding_limit');
          } } } : {}),
          ...(displayEnabled && evaluates('AU-BR-007') ? { display: {
            unresolved: () => { if (!result.limitations.includes('display_write_unresolved')) result.limitations.push('display_write_unresolved'); },
            write: (entry: Ast, kind: string) => {
              if (!result.limitations.includes(kind)) result.limitations.push(kind);
              appendFinding(entry, 'AU-BR-007');
              if (result.findings.length > 100) throw new ExtractionError('finding_limit');
            },
          } } : {}),
          ...(lookupEnabled || onChangeEnabled && asset.client_type === 'onChange' || onLoadEnabled && asset.client_type === 'onLoad' ? { clientLookup: {
            unresolved: () => {
              if (lookupEnabled && !result.limitations.includes('client_lookup_unresolved')) result.limitations.push('client_lookup_unresolved');
              if (onChangeEnabled && !result.limitations.includes('onchange_loading_flow_unresolved')) result.limitations.push('onchange_loading_flow_unresolved');
              if (onLoadEnabled && !result.limitations.includes('onload_data_flow_unresolved')) result.limitations.push('onload_data_flow_unresolved');
            },
            lookup: (entry: Ast, kind: string) => {
              if (!lookupEnabled) return;
              if (!result.limitations.includes(kind)) result.limitations.push(kind);
              appendFinding(entry, 'AU-CL-002');
              if (result.findings.length > 100) throw new ExtractionError('finding_limit');
            },
          } } : {}),
          ...(onLoadEnabled && asset.client_type === 'onLoad' ? { onLoad: {
            unresolved: () => { if (!result.limitations.includes('onload_data_flow_unresolved')) result.limitations.push('onload_data_flow_unresolved'); },
            report: (entry: Ast, kind: string, timing: 'static' | 'runtime' | 'unknown') => {
              for (const flag of [kind, `onload_input_${timing}`]) if (!result.limitations.includes(flag)) result.limitations.push(flag);
              appendFinding(entry, 'AU-CL-003', { kind: 'onload_timing', timing });
              if (result.findings.length > 100) throw new ExtractionError('finding_limit');
            },
          } } : {}),
          ...(onChangeEnabled && asset.client_type === 'onChange' ? { onChange: {
            unresolved: () => { if (!result.limitations.includes('onchange_loading_flow_unresolved')) result.limitations.push('onchange_loading_flow_unresolved'); },
            report: (entry: Ast, kind: string, state: 'guarded' | 'possible' | 'unresolved') => {
              const flag = state === 'guarded' ? 'onchange_lookup_loading_excluded' : state === 'possible' ? 'onchange_lookup_loading_possible' : 'onchange_loading_flow_unresolved';
              if (!result.limitations.includes(flag)) result.limitations.push(flag);
              if (state === 'guarded') return;
              if (!result.limitations.includes(kind)) result.limitations.push(kind);
              appendFinding(entry, 'AU-CL-008');
              if (result.findings.length > 100) throw new ExtractionError('finding_limit');
            },
          } } : {}),
          ...(uiPolicyEnabled ? { uiPolicy: {
            unresolved: () => { if (!result.limitations.includes('ui_policy_control_unresolved')) result.limitations.push('ui_policy_control_unresolved'); },
            control: (entry: Ast, kind: string, dynamic?: boolean) => {
              if (!result.limitations.includes(kind)) result.limitations.push(kind);
              if (dynamic && !result.limitations.includes('ui_policy_dynamic_arguments')) result.limitations.push('ui_policy_dynamic_arguments');
              appendFinding(entry, 'AU-CL-006');
              if (result.findings.length > 100) throw new ExtractionError('finding_limit');
            },
          } } : {}) });
      } catch (error) {
        return reject(error instanceof ExtractionError ? error.reason : error instanceof AnalysisLimitError ? 'analysis_limit' : 'analysis_failed');
      }
    } else {
      const pending = [ast];
      let nodes = 0;
      while (pending.length) {
        const entry = pending.pop()!;
        if (++nodes > 100000) return reject('analysis_limit');
        const callName = entry.type === 'CallExpression' ? memberName(entry.callee) : null;
        const matches: string[] = [];
        if (callName === 'update' && node(entry.callee) && isIdentifier(entry.callee.object, 'current')) matches.push('AU-BR-001');
        if (asset.when === 'async' && ((entry.type === 'MemberExpression' && isIdentifier(entry.object, 'previous'))
          || ['changes', 'changesTo', 'changesFrom'].includes(callName ?? ''))) matches.push('AU-BR-002');
        if (callName === 'getXMLWait') matches.push('AU-CL-004');
        for (const ruleId of matches.filter(rule => result.coverage.evaluated_rule_ids.includes(rule))) {
          appendFinding(entry, ruleId);
          if (result.findings.length > 100) return reject('finding_limit');
        }
        for (const value of Object.values(entry)) {
          if (node(value)) pending.push(value);
          else if (Array.isArray(value)) for (const child of value) if (node(child)) pending.push(child);
        }
      }
    }
  }
  result.findings.sort((a, b) => a.line_start - b.line_start || a.rule_id.localeCompare(b.rule_id));
  if (v2) {
    const validated = reviewResultV2Schema.safeParse({ ...result, schema_version: 'bp-review-0.2',
      instance_binding: v2.instance_binding, review_status: 'partial' });
    return validated.success ? { poc_only: true, status: 'reviewed', result: validated.data } : reject('invalid_result_context');
  }
  if (!result.coverage.skipped_rules.length && !result.limitations.includes('query_like_unresolved')
    && !result.limitations.includes('br_table_context_unknown') && !result.limitations.includes('br_dynamic_scope_unresolved')
    && !result.limitations.includes('abort_flow_unresolved') && !result.limitations.includes('display_write_unresolved')
    && !result.limitations.includes('ui_policy_control_unresolved') && !result.limitations.includes('client_lookup_unresolved')
    && !result.limitations.includes('onchange_loading_flow_unresolved') && !result.limitations.includes('onload_data_flow_unresolved')
    && !result.limitations.includes('onload_input_unknown') && !result.limitations.includes('dom_receiver_unresolved')
    && !result.limitations.includes('setvalue_receiver_unresolved') && !result.limitations.includes('fulltext_query_unresolved')) result.review_status = 'completed';
  const validated = reviewResultSchema.safeParse(result);
  return validated.success ? { poc_only: true, status: 'reviewed', result: validated.data } : reject('invalid_result_context');
}
