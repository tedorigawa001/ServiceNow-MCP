// AP05 PΔ mutation generator for the stage-A candidate, the SA rows of the next stage, the ND rows of
// the ND stage and the S02 rows of the stage-full candidate
// (development-only; never shipped).
// Each AP5-MT row puts exactly one mutation into a fresh copy of the extracted candidate root.
// A row's target must be found exactly once; otherwise the row is not started (target_missing /
// target_not_unique) and no file is written. The judge accepts a row only when the checker fails
// with the row's expected reason and every other reason is on the row's allow-list.
// Usage:
//   node tests/candidate/mutate.mjs list [first|runtime|sa|nd|s02]
//   node tests/candidate/mutate.mjs plan  <root> [group]  (locate the targets, write nothing;
//                                                          default: the stage-A groups first+runtime)
//   node tests/candidate/mutate.mjs apply <root> <MTxx>   (mutate the copy at <root>)
import { readFileSync, writeFileSync, rmSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { moduleEdges } from './lib.mjs';

const SESSION = 'dist/servicenow/bounded-read';
const FAKE = 'dist/servicenow/review-composition-fake-io';
const SAWRAP = 'dist/review/abort-scope-evidence-source-status-probe';
const NDROOT = 'dist/review/abort-scope-evidence-native-diagnostic';
const SOURCE = 'dist/review/bounded-source';
const WORKER = 'dist/review/review-worker.js';
const LIFECYCLE = 'dist/servicenow/review-evidence-lifecycle.js';
const MAP_TAIL = '\n//# sourceMappingURL=';

const sha = b => createHash('sha256').update(b).digest('hex');
const p = (root, rel) => join(root, ...rel.split('/'));
const fail = (code, detail) => { const e = new Error(`${code}: ${detail}`); e.code = code; throw e; };

/** Exactly one occurrence of `anchor` in `text`. */
function once(text, anchor, where) {
  const first = text.indexOf(anchor);
  if (first < 0) fail('target_missing', `${where}: ${JSON.stringify(anchor)}`);
  if (text.indexOf(anchor, first + 1) >= 0) fail('target_not_unique', `${where}: ${JSON.stringify(anchor)}`);
  return first;
}
/** Insert before the trailing source-map comment, which must occur exactly once. */
function beforeMapComment(text, insert, where) {
  const at = once(text, MAP_TAIL, where);
  return text.slice(0, at) + '\n' + insert.replace(/\n$/, '') + text.slice(at);
}
/** The single BoundedReadSession class and the single member matching `pick`. */
function sessionMember(text, pick, where) {
  const { ast } = moduleEdges(text);
  const classes = [];
  const walk = n => {
    if (!n || typeof n.type !== 'string') return;
    if ((n.type === 'ClassDeclaration' || n.type === 'ClassExpression') && n.id?.name === 'BoundedReadSession') classes.push(n);
    for (const k of Object.keys(n)) {
      const v = n[k];
      if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object' && typeof v.type === 'string') walk(v);
    }
  };
  walk(ast);
  if (classes.length !== 1) fail(classes.length ? 'target_not_unique' : 'target_missing', `${where}: BoundedReadSession x${classes.length}`);
  if (!pick) return { cls: classes[0] };
  const hits = classes[0].body.body.filter(pick);
  if (hits.length !== 1) fail(hits.length ? 'target_not_unique' : 'target_missing', `${where}: member x${hits.length}`);
  return { cls: classes[0], member: hits[0] };
}
/** The single BoundedUpdateSetSource class and its single constructor. */
function sourceConstructor(text, where) {
  const { ast } = moduleEdges(text);
  const classes = [];
  const walk = n => {
    if (!n || typeof n.type !== 'string') return;
    if ((n.type === 'ClassDeclaration' || n.type === 'ClassExpression') && n.id?.name === 'BoundedUpdateSetSource') classes.push(n);
    for (const k of Object.keys(n)) {
      const v = n[k];
      if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object' && typeof v.type === 'string') walk(v);
    }
  };
  walk(ast);
  if (classes.length !== 1) fail(classes.length ? 'target_not_unique' : 'target_missing', `${where}: BoundedUpdateSetSource x${classes.length}`);
  const ctors = classes[0].body.body.filter(m => m.type === 'MethodDefinition' && m.kind === 'constructor');
  if (ctors.length !== 1) fail(ctors.length ? 'target_not_unique' : 'target_missing', `${where}: constructor x${ctors.length}`);
  return ctors[0].value;
}
/** Insert a statement as the first statement of the source constructor. */
function intoSourceConstructor(text, stmt, where) {
  const fn = sourceConstructor(text, where);
  const at = fn.body.start + 1;
  return text.slice(0, at) + ` ${stmt}` + text.slice(at);
}
/** Append one parameter to the source constructor. */
function addSourceParameter(text, name, where) {
  const fn = sourceConstructor(text, where);
  if (!fn.params.length) fail('target_missing', `${where}: constructor without parameters`);
  const at = fn.params.at(-1).end;
  return text.slice(0, at) + `, ${name}` + text.slice(at);
}
const key = m => m.key?.type === 'PrivateIdentifier' ? `#${m.key.name}` : m.key?.name;
const isMethod = (name, { isStatic = false, kind = 'method' } = {}) => m =>
  m.type === 'MethodDefinition' && m.kind === kind && !!m.static === isStatic && key(m) === name;
/** Insert a statement as the first statement of the selected method body. */
function intoMethod(text, pick, stmt, where) {
  const { member } = sessionMember(text, pick, where);
  const at = member.value.body.start + 1;
  return text.slice(0, at) + ` ${stmt}` + text.slice(at);
}
/** Embed one source text into a source map that carries no embedded sources yet. */
function embed(text, content, where) {
  const map = JSON.parse(text);
  if (!Array.isArray(map.sources) || map.sources.length === 0) fail('target_missing', `${where}: no sources`);
  if (map.sources.length !== 1) fail('target_not_unique', `${where}: sources x${map.sources.length}`);
  if (map.sourcesContent !== undefined) fail('target_not_unique', `${where}: sourcesContent already present`);
  return JSON.stringify({ ...map, sourcesContent: [content] });
}
/**
 * Replace `anchor` inside the selected session member. The anchor must occur exactly once in the
 * whole file and exactly once inside that member, so the edit lands on one logical position only.
 */
function inMember(text, pick, anchor, replacement, where) {
  once(text, anchor, where);
  const { member } = sessionMember(text, pick, where);
  const rel = once(text.slice(member.start, member.end), anchor, `${where} (member)`);
  const at = member.start + rel;
  return text.slice(0, at) + replacement + text.slice(at + anchor.length);
}
/**
 * Insert a statement as the first statement of the single `static {}` block of the session class, or add one
 * `static {}` block with it when the class has none (the stage-full candidate; approved 2026-11-25).
 */
function intoStaticBlock(text, stmt, where) {
  const { cls } = sessionMember(text, null, where);
  const blocks = cls.body.body.filter(m => m.type === 'StaticBlock');
  if (blocks.length > 1) fail('target_not_unique', `${where}: static block x${blocks.length}`);
  if (!blocks.length) return text.slice(0, cls.body.end - 1) + `    static { ${stmt} }\n` + text.slice(cls.body.end - 1);
  const at = blocks[0].start + text.slice(blocks[0].start, blocks[0].end).indexOf('{') + 1;
  return text.slice(0, at) + ` ${stmt}` + text.slice(at);
}
const neutralMap = JSON.stringify({ version: 3, file: 'mutation', sources: ['mutation.ts'], names: [], mappings: '' });

// op: ['add', rel, text] | ['edit', rel, fn(text) -> text] | ['delete', rel]  (one path per row)
const ROWS = [
  ['MT01', 'SL16', 'fake_js_present', ['add', `${FAKE}.js`, 'export {};\n']],
  ['MT02', 'SL16', 'fake_declaration_present', ['add', `${FAKE}.d.ts`, 'export {};\n']],
  ['MT03', 'SL16', 'fake_js_map_present', ['add', `${FAKE}.js.map`, neutralMap]],
  ['MT04', 'SL16', 'fake_declaration_map_present', ['add', `${FAKE}.d.ts.map`, neutralMap]],
  ['MT05', 'SL16', 'fake_static_edge', ['edit', `${SESSION}.js`, (t, w) => {
    const a = "from './review-release-config.js';";
    const at = once(t, a, w); return t.slice(0, at) + "from './review-composition-fake-io.js';" + t.slice(at + a.length);
  }]],
  ['MT06', 'SL16', 'fake_aliased_edge', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    "const mutationFakeIoModule = './review-composition-' + 'fake-io.js';\nexport const mutationLoadFakeIo = () => import(mutationFakeIoModule);", w)]],
  ['MT07', 'SL16', 'fake_reexport_edge', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    "export { mutationFakeIo } from './review-composition-fake-io.js';", w)]],
  ['MT08', 'SL16', 'fake_dynamic_edge', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    "export const mutationLoadFakeIo = () => import('./review-composition-fake-io.js');", w)]],
  ['MT09', 'SL16', 'fake_type_edge', ['edit', `${SESSION}.d.ts`, (t, w) => {
    const a = "from './review-release-config.js';";
    const at = once(t, a, w); return t.slice(0, at) + "from './review-composition-fake-io.js';" + t.slice(at + a.length);
  }]],
  ['MT10', 'SL16', 'fake_map_source_edge', ['edit', `${SESSION}.js.map`, (t, w) => embed(t, "import './review-composition-fake-io.js';\n", w)]],
  // Runtime rows: one position in the compiled session is removed or changed (group 'runtime').
  ['MT11', 'SL17', 'synthetic_early_guard_missing', ['edit', `${SESSION}.js`, (t, w) =>
    inMember(t, isMethod('prepareNewReviewComposition', { isStatic: true }), "(k !== 'signal' && k !== 'limits')",
      "(k !== 'signal' && k !== 'limits' && k !== 'synthetic_io')", w)], 'runtime'],
  // SA rows of the next stage (group 'sa'): each adds one piece of the retired SA path to a candidate
  // from which SA has been removed. The registration (MT19) is a never-called closure so the module
  // still loads; the re-export (MT29) points at the retired wrapper, which the candidate does not
  // ship, so the session no longer loads and SL18 also reports the load failure (allow-list below).
  ['MT13', 'SL18', 'sa_named_export_present', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    'export function takeStatusAcceptanceProbe() { return undefined; }', w)], 'sa'],
  ['MT15', 'SL18', 'sa_probe_slot_present', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t, 'let statusProbe;', w)], 'sa'],
  ['MT17', 'SL18', 'sa_private_runner_retained', ['edit', `${SESSION}.js`, (t, w) => {
    const { cls } = sessionMember(t, null, w);
    const at = cls.body.end - 1;
    return t.slice(0, at) + '    static async #runStatusAcceptanceProbe() { }\n' + t.slice(at);
  }], 'sa'],
  ['MT19', 'SL18', 'sa_probe_registration_retained', ['edit', `${SESSION}.js`, (t, w) =>
    intoStaticBlock(t, 'void (() => { statusProbe = undefined; });', w)], 'sa'],
  ['MT21', 'SL18', 'sa_wrapper_js_present', ['add', `${SAWRAP}.js`, 'export {};\n'], 'sa'],
  ['MT22', 'SL18', 'sa_wrapper_declaration_present', ['add', `${SAWRAP}.d.ts`, 'export {};\n'], 'sa'],
  ['MT23', 'SL18', 'sa_wrapper_js_map_present', ['add', `${SAWRAP}.js.map`, neutralMap], 'sa'],
  ['MT24', 'SL18', 'sa_wrapper_declaration_map_present', ['add', `${SAWRAP}.d.ts.map`, neutralMap], 'sa'],
  ['MT29', 'SL18', 'sa_friend_reexport_edge', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    "export { probeNewStatusAcceptance } from '../review/abort-scope-evidence-source-status-probe.js';", w)], 'sa',
    ['required_session_load_failed']],
  // ND rows of the ND stage (group 'nd'): each adds one piece of the retired ND path to a candidate from
  // which ND has been removed. The registration (MT20) is a never-called closure so the module still
  // loads; the dynamic edge (MT30) is never called; the type reference (MT31) is in the declaration only.
  ['MT14', 'SL19', 'nd_named_export_present', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    'export function takeNativeStatusCompositionProbe() { return undefined; }', w)], 'nd'],
  ['MT16', 'SL19', 'nd_probe_slot_present', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t, 'let nativeStatusProbe;', w)], 'nd'],
  ['MT18', 'SL19', 'nd_private_runner_retained', ['edit', `${SESSION}.js`, (t, w) => {
    const { cls } = sessionMember(t, null, w);
    const at = cls.body.end - 1;
    return t.slice(0, at) + '    static async #runNativeStatusProbe() { }\n' + t.slice(at);
  }], 'nd'],
  ['MT20', 'SL19', 'nd_probe_registration_retained', ['edit', `${SESSION}.js`, (t, w) =>
    intoStaticBlock(t, 'void (() => { nativeStatusProbe = undefined; });', w)], 'nd'],
  ['MT25', 'SL19', 'nd_wrapper_js_present', ['add', `${NDROOT}.js`, 'export {};\n'], 'nd'],
  ['MT26', 'SL19', 'nd_wrapper_declaration_present', ['add', `${NDROOT}.d.ts`, 'export {};\n'], 'nd'],
  ['MT27', 'SL19', 'nd_wrapper_js_map_present', ['add', `${NDROOT}.js.map`, neutralMap], 'nd'],
  ['MT28', 'SL19', 'nd_wrapper_declaration_map_present', ['add', `${NDROOT}.d.ts.map`, neutralMap], 'nd'],
  ['MT30', 'SL19', 'nd_friend_dynamic_edge', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    "export const mutationLoadNative = () => import('../review/abort-scope-evidence-native-diagnostic.js');", w)], 'nd'],
  ['MT31', 'SL19', 'nd_friend_type_edge', ['edit', `${SESSION}.d.ts`, (t, w) => beforeMapComment(t,
    "declare type MutationNativeInput = import('../review/abort-scope-evidence-native-diagnostic.js').NativeInput;", w)], 'nd'],
  // S02 rows of the stage-full candidate (group 's02'): each adds one piece of the retired creation /
  // private-claim path (and the session's composition continuation, S07) to a candidate from which they
  // have been removed. The registration (MT59) and the claim reads (MT60, MT64) sit in closures that are
  // never called, so both modules still load. MT66 and MT68 are runtime rows for SL17. MT66 stops the
  // session at the last rejection SL17 makes (a fourth argument): SL17 runs its constructor checks inside
  // session.run(), which then rejects as well, so `normal_session_failed` is on MT66's allow-list (fixed from
  // the shape of run(), before any run). MT68 keeps the session running but makes its payload charge a
  // no-op after a rejected third or fourth argument. MT69..MT74 (approved 2026-11-25) break one SL17 judgement
  // each: the C07-B rejections and the accepted explicit undefined at the start of the source constructor
  // (an early `return` accepts the arguments, whatever the candidate's own guard looks like), the rejection
  // code (another exception), and the outer-Proxy guard of the session's normal preparation.
  ['MT57', 'SL23', 's02_claim_export_present', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    'export function claimPrivateCompositionSource() { return false; }', w)], 's02'],
  ['MT58', 'SL23', 's02_claim_slot_present', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t, 'let sourceConstructionClaim;', w)], 's02'],
  ['MT59', 'SL23', 's02_claim_registration_retained', ['edit', `${SESSION}.js`, (t, w) => {
    const { cls } = sessionMember(t, null, w);
    const at = cls.body.end - 1;
    return t.slice(0, at) + '    static { void (() => { sourceConstructionClaim = undefined; }); }\n' + t.slice(at);
  }], 's02'],
  ['MT60', 'SL23', 's02_claim_import_edge', ['edit', `${SOURCE}.js`, (t, w) => beforeMapComment(t,
    "import * as mutationSession from '../servicenow/bounded-read.js';\nexport const mutationClaim = () => mutationSession.claimPrivateCompositionSource;", w)], 's02'],
  ['MT61', 'SL23', 's02_creation_parameter_retained', ['edit', `${SOURCE}.js`, (t, w) => addSourceParameter(t, 'creation', w)], 's02'],
  ['MT62', 'SL23', 's02_creation_type_present', ['edit', `${SOURCE}.d.ts`, (t, w) => beforeMapComment(t,
    'export interface CompositionSourceConstruction { readonly key: object; }', w)], 's02'],
  ['MT63', 'SL23', 's02_status_draft_type_present', ['edit', `${SOURCE}.d.ts`, (t, w) => beforeMapComment(t,
    'export type StatusAcceptanceDraft = { readonly state: string };', w)], 's02'],
  ['MT64', 'SL23', 's02_observe_callback_retained', ['edit', `${SOURCE}.js`, (t, w) =>
    intoSourceConstructor(t, 'void (() => input.observeReleaseUtc);', w)], 's02'],
  ['MT65', 'SL23', 's02_composition_field_retained', ['edit', `${SESSION}.js`, (t, w) => {
    const { cls } = sessionMember(t, null, w);
    const at = cls.body.end - 1;
    return t.slice(0, at) + '    #compositionKey;\n' + t.slice(at);
  }], 's02'],
  ['MT66', 'SL17', 'post_rejection_accounting_lost', ['edit', `${SOURCE}.js`, (t, w) =>
    intoSourceConstructor(t, "if (arguments.length > 3) session.stop('closed');", w)], 's02', ['normal_session_failed']],
  ['MT67', 'SL23', 's02_claim_declaration_present', ['edit', `${SESSION}.d.ts`, (t, w) => beforeMapComment(t,
    'export declare function claimPrivateCompositionSource(): boolean;', w)], 's02'],
  ['MT68', 'SL17', 'post_rejection_accounting_lost', ['edit', `${SOURCE}.js`, (t, w) =>
    intoSourceConstructor(t, 'if (arguments.length > 3 || (arguments.length === 3 && arguments[2] !== undefined)) session.chargePayload = () => {};', w)], 's02'],
  ['MT69', 'SL17', 'source_extra_argument_accepted', ['edit', `${SOURCE}.js`, (t, w) =>
    intoSourceConstructor(t, "if (arguments.length === 3 && typeof arguments[2] === 'object' && arguments[2] !== null) return;", w)], 's02'],
  ['MT70', 'SL17', 'source_extra_argument_accepted', ['edit', `${SOURCE}.js`, (t, w) =>
    intoSourceConstructor(t, 'if (arguments.length === 3 && arguments[2] === null) return;', w)], 's02'],
  ['MT71', 'SL17', 'source_extra_argument_accepted', ['edit', `${SOURCE}.js`, (t, w) =>
    intoSourceConstructor(t, 'if (arguments.length > 3) return;', w)], 's02'],
  ['MT72', 'SL17', 'explicit_undefined_rejected', ['edit', `${SOURCE}.js`, (t, w) =>
    intoSourceConstructor(t, "if (arguments.length === 3 && arguments[2] === undefined) throw new Error('mutation');", w)], 's02'],
  ['MT73', 'SL17', 'source_extra_argument_accepted', ['edit', `${SOURCE}.js`, (t, w) =>
    intoSourceConstructor(t, "if (arguments.length > 3 || (arguments.length === 3 && arguments[2] !== undefined)) throw new TypeError('mutation');", w)], 's02'],
  ['MT74', 'SL17', 'outer_proxy_not_rejected', ['edit', `${SESSION}.js`, (t, w) =>
    inMember(t, isMethod('prepareNewReviewComposition', { isStatic: true }), 'types.isProxy(options)', 'false', w)], 's02'],
  ['MT12', 'SL05', 'required_canonical_kernel_missing', ['delete', 'dist/servicenow/review-canonical-budget.js']],
  ['MT32', 'SL09', 'required_source_kernel_missing', ['delete', 'dist/servicenow/review-kernel/source-values.js']],
  ['MT33', 'SL20', 'legacy_observation_constructor_edge', ['edit', `${SESSION}.js`, (t, w) =>
    intoMethod(t, isMethod('constructor', { kind: 'constructor' }), 'this.releaseObservation = undefined;', w)]],
  ['MT34', 'SL20', 'legacy_time_stop_edge', ['edit', `${SESSION}.js`, (t, w) =>
    intoMethod(t, isMethod('stop'), 'this.clearReleaseComparison?.();', w)]],
  ['MT35', 'SL20', 'legacy_time_rollback_edge', ['edit', `${SESSION}.js`, (t, w) =>
    intoMethod(t, isMethod('#rollbackConstruction'), 'this.releaseObservation?.close?.();', w)]],
  ['MT36', 'SL20', 'legacy_time_prepare_edge', ['edit', `${SESSION}.js`, (t, w) =>
    intoMethod(t, isMethod('prepareNewReviewComposition', { isStatic: true }), 'void createReleaseTimeHandoff;', w)]],
  ['MT37', 'SL20', 'legacy_time_aliased_edge', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    "const mutationObservationModule = './review-kernel/' + 'release-observation.js';\nexport const mutationLoadObservation = () => import(mutationObservationModule);", w)]],
  ['MT38', 'SL20', 'legacy_time_reexport_edge', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    "export * from './review-kernel/release-time-handoff.js';", w)]],
  ['MT39', 'SL20', 'legacy_time_dynamic_edge', ['edit', `${SESSION}.js`, (t, w) => beforeMapComment(t,
    "export const mutationLoadHandoff = () => import('./review-kernel/release-time-handoff.js');", w)]],
  ['MT40', 'SL20', 'legacy_time_runner_retained', ['edit', `${SESSION}.js`, (t, w) => {
    const { cls } = sessionMember(t, null, w);
    const at = cls.body.end - 1;
    return t.slice(0, at) + '    async #prepareCompositionIO() { }\n' + t.slice(at);
  }]],
  ['MT41', 'SL20', 'legacy_time_declaration_present', ['edit', `${SESSION}.d.ts`, (t, w) => beforeMapComment(t,
    'declare type ReleaseInputProjection = { readonly mutation: true };', w)]],
  ['MT42', 'SL20', 'legacy_time_js_map_present', ['edit', `${SESSION}.js.map`, (t, w) => embed(t, 'createReleaseTimeHandoff();\n', w)]],
  ['MT43', 'SL20', 'legacy_time_declaration_map_present', ['edit', `${SESSION}.d.ts.map`, (t, w) => embed(t, 'type Mutation = ReleaseInputProjection;\n', w)]],
  ['MT44', 'SL11', 'required_time_kernel_missing', ['delete', 'dist/servicenow/review-kernel/release-time-handoff.js']],
  ['MT45', 'SL11', 'required_time_map_missing', ['delete', 'dist/servicenow/review-kernel/release-time-owner.d.ts.map']],
  ['MT46', 'SL12', 'normal_stop_revoke_missing', ['edit', `${SESSION}.js`, (t, w) =>
    inMember(t, isMethod('stop'), 'this.#runOwner.revoke(this.stopCode);', '', w)], 'runtime'],
  ['MT47', 'SL12', 'normal_close_release_missing', ['edit', `${SESSION}.js`, (t, w) =>
    inMember(t, isMethod('#rollbackConstruction'), "release('core', this.#budget ? () => this.#budget.writer.close() : undefined);", '', w)], 'runtime'],
  ['MT48', 'SL12', 'normal_time_origin_changed', ['edit', `${SESSION}.js`, (t, w) =>
    inMember(t, isMethod('constructor', { kind: 'constructor' }), 'this.startedAt = new Date().toISOString();',
      'this.startedAt = new Date(Date.now() - 3600000).toISOString();', w)], 'runtime'],
  ['MT49', 'SL13', 'required_worker_entry_missing', ['delete', WORKER]],
  ['MT50', 'SL13', 'required_lifecycle_missing', ['delete', LIFECYCLE]],
  ['MT51', 'SL13', 'required_prod_dependency_missing', ['delete', 'node_modules/saxes/package.json']],
  ['MT52', 'SL21', 'dev_loader_boundary_violation', ['edit', WORKER, (t, w) => beforeMapComment(t, "import 'tsx/esm';", w)]],
  ['MT53', 'SL21', 'foreign_dist_boundary_violation', ['edit', WORKER, (t, w) => beforeMapComment(t,
    "import '../../../other/dist/review/payload-review.js';", w)]],
  ['MT54', 'SL21', 'dev_output_in_payload', ['add', 'tests/review/stale.js', 'export {};\n']],
  ['MT55', 'SL21', 'dev_bootstrap_in_payload', ['add', 'dist/review/dev-worker-bootstrap.mjs', 'export {};\n']],
  ['MT56', 'SL21', 'fixture_authority_retained', ['edit', LIFECYCLE, (t, w) => beforeMapComment(t,
    'export function registerPreparedFixtureSource() { }', w)]],
];

/**
 * Rows in manifest order. `group` is 'first' for the 33 rows of the first stage-A series, 'runtime'
 * for MT11 and MT46..MT48 (one position in the compiled session), and 'sa' for the nine SL18 rows of
 * the next stage (MT13/15/17/19/21..24/29), which need a candidate without SA, and 'nd' for the ten SL19
 * rows of the ND stage (MT14/16/18/20/25..28/30/31), which need a candidate without ND, and 's02' for the
 * ten SL23 rows and the eight SL17 rows of the stage-full candidate (MT57..MT74), which need a candidate
 * without S02. `allow` lists the extra reasons the row may carry besides `expect`; it is fixed before the
 * run. It is empty for every row except MT29 and MT66 (see above).
 */
export const rows = ROWS.map(([id, slot, expect, op, group = 'first', allow = []]) => ({ id, group, slot, expect, allow: [...allow], op: op[0], path: op[1] }));
const STAGE_A = new Set(['first', 'runtime']);
const GROUPS = new Set(rows.map(r => r.group));

/** Rows of one group, or of the stage-A groups when none is given. An unknown group is refused. */
export function groupRows(group, { stageAByDefault = true } = {}) {
  if (group === undefined) return stageAByDefault ? rows.filter(r => STAGE_A.has(r.group)) : rows;
  if (!GROUPS.has(group)) fail('unknown_group', group);
  return rows.filter(r => r.group === group);
}

/** Build (and unless dryRun, write) the single mutation of `id` into the copy at `root`. */
export function applyRow(root, id, { dryRun = false } = {}) {
  const row = ROWS.find(r => r[0] === id);
  if (!row) fail('unknown_row', id);
  const [, , , [op, rel, arg]] = row;
  const file = p(root, rel), where = `${id} ${rel}`;
  const had = existsSync(file);
  const before = had ? readFileSync(file) : null;
  let after = null;
  if (op === 'add') { if (had) fail('target_not_unique', `${where}: already present`); after = Buffer.from(arg); }
  else if (!had) fail('target_missing', where);
  else if (op === 'edit') {
    const next = arg(before.toString('utf8'), where);
    if (next === before.toString('utf8')) fail('target_missing', `${where}: no change`);
    after = Buffer.from(next);
  }
  if (!dryRun) {
    if (op === 'delete') rmSync(file);
    else { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, after); }
  }
  return { id, op, path: rel, before_sha256: before && sha(before), after_sha256: after && sha(after),
    before_bytes: before?.length ?? null, after_bytes: after?.length ?? null };
}

/** PΔ judgement for one row: the checker must fail with `expect`, and nothing outside `allow`. */
export function judge(row, out) {
  const reasons = Array.isArray(out?.reasons) ? out.reasons : [];
  const extra = reasons.filter(r => r !== row.expect && !row.allow.includes(r));
  const ok = out?.verdict === 'fail' && reasons.includes(row.expect) && !extra.length;
  return { ok, verdict: out?.verdict ?? null, expect: row.expect, reasons, extra };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [cmd, root, arg] = process.argv.slice(2);
  const say = o => process.stdout.write(`${JSON.stringify(o)}\n`);
  try {
    if (cmd === 'list') say(groupRows(root, { stageAByDefault: false }));   // here `root` is the optional group
    else if (cmd === 'plan') say(groupRows(arg).map(r => applyRow(root, r.id, { dryRun: true })));
    else if (cmd === 'apply') say(applyRow(root, arg));
    else throw new Error('usage: list [group] | plan <root> [group] | apply <root> <MTxx>');
  } catch (e) { say({ error: e.code ?? 'error', message: String(e.message ?? e) }); process.exitCode = 2; }
}
