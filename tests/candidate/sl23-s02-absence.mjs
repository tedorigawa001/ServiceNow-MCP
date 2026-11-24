// AP5-SL23 (P0, AP02 S02 and the rest of S07): the remaining session and source modules load
// normally, and the old creation / private-claim path is gone from them: no exported or declared claim
// function,
// no module-level claim slot, no claim registration in `static {}`, no shipped module reaching the claim
// by name, no third (creation) parameter on the source constructor (JS or declaration), no creation type
// or status-draft type in the source declaration, no observation callbacks on the source's release
// observation, and none of the session's composition-continuation fields (`#compositionKey`,
// `#compositionSource`, `#compositionRevoke`). Kept by design and not judged here: `#compositionStarted`,
// `#checkComposition`, the normal two-argument source and its release observation (S02/S07 rows of the
// AP02 removal scope). Reason codes follow AP5-MT57..MT65 and MT67 (approved 2026-11-24 with the SL23
// design; MT67 and `s02_claim_declaration_present` were added at its review). Exactly one session class and
// one source class must be found; otherwise the check reports `required_session_missing`.
// The old creation entry is never started (SP07): only the module surface, the class shapes and the
// declarations are read.
import { listFiles, read, exists, moduleEdges, importFrom, probe, result, ts } from './lib.mjs';

const SESSION = 'dist/servicenow/bounded-read';
const SOURCE = 'dist/review/bounded-source';
const CLAIM = 'claimPrivateCompositionSource';
const SLOT = 'sourceConstructionClaim';
const FIELDS = ['compositionKey', 'compositionSource', 'compositionRevoke'];
const CREATION_TYPE = 'CompositionSourceConstruction';
const STATUS_DRAFT = 'StatusAcceptanceDraft';
const OBSERVE = 'observeRelease';
const CALLBACK_NAMES = new Set(['observeUtc', 'acceptObservation', 'observeReleaseUtc', 'acceptReleaseObservation']);

const walk = (node, fn, parents = []) => {
  if (!node || typeof node.type !== 'string') return;
  fn(node, parents);
  const next = [...parents, node];
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach(c => walk(c, fn, next));
    else if (v && typeof v === 'object' && typeof v.type === 'string') walk(v, fn, next);
  }
};
const specName = s => s?.type === 'Literal' ? s.value : s?.name;
const classNamed = (ast, name) => {
  const hits = [];
  walk(ast, n => { if ((n.type === 'ClassDeclaration' || n.type === 'ClassExpression') && n.id?.name === name) hits.push(n); });
  return hits;
};
const privateName = m => m.key?.type === 'PrivateIdentifier' ? m.key.name : undefined;
const paramName = p => p?.type === 'AssignmentPattern' ? p.left?.name : p?.type === 'RestElement' ? p.argument?.name : p?.name;

export async function check(root) {
  const reasons = [], checks = {};
  for (const rel of [`${SESSION}.js`, `${SOURCE}.js`])
    if (!exists(root, rel)) return result('SL23', ['required_session_missing'], checks);
  const files = listFiles(root);

  // Session module: exported claim, module-level slot, registration in `static {}`, composition fields.
  const { ast: sessionAst } = moduleEdges(read(root, `${SESSION}.js`));
  const exported = new Set();
  walk(sessionAst, (n, parents) => {
    if (n.type === 'ExportNamedDeclaration' && !n.source) {
      const d = n.declaration;
      if (d?.id?.name) exported.add(d.id.name);
      for (const v of d?.declarations ?? []) if (v.id?.name) exported.add(v.id.name);
      for (const s of n.specifiers ?? []) exported.add(specName(s.exported));
    }
    if (n.type === 'VariableDeclarator' && n.id?.name === SLOT && parents.at(-2)?.type === 'Program') reasons.push('s02_claim_slot_present');
    if (n.type === 'VariableDeclarator' && n.id?.name === SLOT && parents.at(-3)?.type === 'Program' && parents.at(-2)?.type === 'ExportNamedDeclaration') reasons.push('s02_claim_slot_present');
    if (n.type === 'AssignmentExpression' && n.left?.type === 'Identifier' && n.left.name === SLOT && parents.some(p => p.type === 'StaticBlock')) reasons.push('s02_claim_registration_retained');
  });
  if (exported.has(CLAIM)) reasons.push('s02_claim_export_present');
  const sessions = classNamed(sessionAst, 'BoundedReadSession');
  checks.session_classes = sessions.length;
  if (sessions.length !== 1) reasons.push('required_session_missing');
  const fields = [];
  for (const cls of sessions)
    for (const m of cls.body.body)
      if ((m.type === 'PropertyDefinition' || m.type === 'MethodDefinition') && FIELDS.includes(privateName(m))) fields.push(`#${privateName(m)}`);
  if (fields.length) reasons.push('s02_composition_field_retained');
  checks.composition_fields = [...new Set(fields)].sort();

  // Source module: constructor arity (JS) and the observation callbacks of its release observation.
  const { ast: sourceAst } = moduleEdges(read(root, `${SOURCE}.js`));
  const sources = classNamed(sourceAst, 'BoundedUpdateSetSource');
  checks.source_classes = sources.length;
  if (sources.length !== 1) reasons.push('required_session_missing');
  const ctorParams = [], callbacks = [];
  for (const cls of sources) {
    for (const m of cls.body.body) {
      if (m.type === 'MethodDefinition' && m.kind === 'constructor') ctorParams.push(m.value.params.length);
      if (m.type === 'MethodDefinition' && privateName(m) === OBSERVE)
        for (const p of m.value.params) if (CALLBACK_NAMES.has(paramName(p))) callbacks.push(`param:${paramName(p)}`);
    }
    walk(cls, n => {
      if (n.type === 'MemberExpression' && !n.computed && CALLBACK_NAMES.has(n.property?.name)) callbacks.push(`member:${n.property.name}`);
    });
  }
  checks.source_constructor_params_js = ctorParams;
  if (ctorParams.some(n => n !== 2)) reasons.push('s02_creation_parameter_retained');
  checks.observe_callbacks = [...new Set(callbacks)].sort();
  if (callbacks.length) reasons.push('s02_observe_callback_retained');

  // Any shipped module reaching the claim by name: named import, property read, destructuring, re-export.
  for (const rel of files.filter(f => f.endsWith('.js') || f.endsWith('.mjs'))) {
    const { ast } = moduleEdges(read(root, rel));
    walk(ast, n => {
      if (n.type === 'ImportDeclaration' && (n.specifiers ?? []).some(s => s.type === 'ImportSpecifier' && specName(s.imported) === CLAIM))
        reasons.push('s02_claim_import_edge');
      if (n.type === 'ExportNamedDeclaration' && n.source && (n.specifiers ?? []).some(s => specName(s.local) === CLAIM || specName(s.exported) === CLAIM))
        reasons.push('s02_claim_import_edge');
      if (n.type === 'MemberExpression' && (n.computed ? n.property?.value : n.property?.name) === CLAIM) reasons.push('s02_claim_import_edge');
      if (n.type === 'ObjectPattern' && n.properties.some(pr => pr.type === 'Property' && (pr.computed ? pr.key.value : (pr.key.name ?? pr.key.value)) === CLAIM))
        reasons.push('s02_claim_import_edge');
    });
  }

  // Declaration layer of the session module: the claim must not be declared there either.
  if (exists(root, `${SESSION}.d.ts`) && new RegExp(`\\b${CLAIM}\\b`).test(read(root, `${SESSION}.d.ts`)))
    reasons.push('s02_claim_declaration_present');

  // Declaration layer of the source module: constructor parameters and the two retired types.
  if (exists(root, `${SOURCE}.d.ts`)) {
    const file = ts.createSourceFile('bounded-source.d.ts', read(root, `${SOURCE}.d.ts`), ts.ScriptTarget.Latest, true);
    const cls = file.statements.filter(s => ts.isClassDeclaration(s) && s.name?.text === 'BoundedUpdateSetSource');
    const counts = cls.flatMap(c => c.members.filter(ts.isConstructorDeclaration).map(k => k.parameters.length));
    checks.source_constructor_params_dts = counts;
    if (counts.some(n => n !== 2)) reasons.push('s02_creation_parameter_retained');
    const names = new Set();
    const visit = n => { if (ts.isIdentifier(n)) names.add(n.text); ts.forEachChild(n, visit); };
    visit(file);
    if (names.has(CREATION_TYPE)) reasons.push('s02_creation_type_present');
    if (names.has(STATUS_DRAFT)) reasons.push('s02_status_draft_type_present');
    checks.declaration_types = [CREATION_TYPE, STATUS_DRAFT].filter(t => names.has(t));
  }

  // Both remaining modules must load normally; then their namespaces are inspected.
  await probe(reasons, checks, 'session_load', 'required_session_load_failed', async () => {
    const session = await importFrom(root, `${SESSION}.js`);
    const source = await importFrom(root, `${SOURCE}.js`);
    if (Object.keys(session).includes(CLAIM)) reasons.push('s02_claim_export_present');
    return { session_claim: Object.keys(session).includes(CLAIM), source_class: typeof source.BoundedUpdateSetSource,
      source_length: typeof source.BoundedUpdateSetSource === 'function' ? source.BoundedUpdateSetSource.length : null };
  });
  return result('SL23', reasons, checks);
}
