// AP5-SL10 (P+, AP03 cross): normal non-Proxy options are accepted, inherited getters are never
// read, only own data values of the two allowed options are used, and (with the AP02 S02 stage)
// the C07-B source constructor keeps the explicit-undefined third argument and declares two.
import { exists, importFrom, read, probe, result, ts } from './lib.mjs';

const input = { update_set_sys_id: 'a'.repeat(32) };
const snapshot = () => ({ instanceUrl: 'https://candidate-sl10.invalid', authMode: 'per-user', perUserBearerToken: 'CANDIDATE_CHECK_ONLY',
  oauth: { clientId: 'unused', clientSecret: 'unused' } });

export async function check(root, { stage } = {}) {
  if (stage !== 'A' && stage !== 'full') throw new Error('SL10 needs an explicit stage: A or full');
  const reasons = [], checks = { stage };
  if (!exists(root, 'dist/servicenow/bounded-read.js')) return result('SL10', ['required_session_missing'], checks);
  const { BoundedReadSession } = await importFrom(root, 'dist/servicenow/bounded-read.js');
  const prepare = options => BoundedReadSession.prepareNewReviewComposition(snapshot(), input, options);
  const bound = r => r?.state === 'constructor_bound' && typeof r?.then === 'undefined';

  await probe(reasons, checks, 'normal_options', 'normal_options_rejected', () => {
    for (const [name, options] of [['empty', {}], ['signal', { signal: new AbortController().signal }], ['undefined_values', { signal: undefined, limits: undefined }]])
      if (!bound(prepare(options))) throw new Error(`not bound: ${name}`);
  });
  let reads = 0;
  const proto = {};
  for (const k of ['signal', 'limits', 'synthetic_io']) Object.defineProperty(proto, k, { get() { reads++; throw new Error('inherited read'); } });
  await probe(reasons, checks, 'inherited_getters', 'inherited_option_read', () => {
    if (!bound(prepare(Object.create(proto))) || reads !== 0) throw new Error(`inherited reads=${reads}`);
  });
  let accessorCalls = 0;
  const accessor = Object.defineProperty({}, 'signal', { enumerable: true, get() { accessorCalls++; return undefined; } });
  await probe(reasons, checks, 'own_accessor', 'own_accessor_accepted', () => {
    let code;
    try { prepare(accessor); } catch (e) { code = e?.code; }
    if (code !== 'invalid_input' || accessorCalls !== 0) throw new Error(`code=${code} calls=${accessorCalls}`);
  });

  if (stage === 'A') { checks.c07b = 'out_of_scope_stage_A'; return result('SL10', reasons, checks); }
  const { ServiceNowClient } = await importFrom(root, 'dist/servicenow/client.js');
  const { BoundedUpdateSetSource, parseBoundedSourceInput } = await importFrom(root, 'dist/review/bounded-source.js');
  await probe(reasons, checks, 'c07b_explicit_undefined', 'explicit_undefined_rejected', async () => {
    const session = new ServiceNowClient(snapshot()).createBoundedReadSession({ fetch: async () => { throw new Error('no dispatch'); } });
    await session.run(async () => { new BoundedUpdateSetSource(session, parseBoundedSourceInput(input), undefined); });
  });
  await probe(reasons, checks, 'c07b_declared_arity', 'source_declared_arity_mismatch', () => {
    const file = ts.createSourceFile('bounded-source.d.ts', read(root, 'dist/review/bounded-source.d.ts'), ts.ScriptTarget.Latest, true);
    const cls = file.statements.find(s => ts.isClassDeclaration(s) && s.name?.text === 'BoundedUpdateSetSource');
    const ctors = cls ? cls.members.filter(ts.isConstructorDeclaration) : [];
    const counts = ctors.map(c => c.parameters.length);
    if (!ctors.length || counts.some(n => n !== 2)) throw new Error(`declared constructor parameters: ${JSON.stringify(counts)}`);
  });
  return result('SL10', reasons, checks);
}
