// AP5-SL21 (P0, PK04): the shipped payload resolves only inside the candidate and its declared
// production dependencies, and carries no development output. Reason codes follow AP5-MT52..MT56.
// Static only; no worker, loader or dependency is started.
import { builtinModules } from 'node:module';
import { listFiles, read, exists, resolveSpecifier, moduleEdges, result } from './lib.mjs';

const FIXTURE_AUTHORITY = ['registerPreparedFixtureSource', 'claimPreparedFixtureOwner', 'claimPreparedTransportBudget',
  'markReviewEvidenceAuthReady', 'revokeReviewEvidenceSession'];
const EXCLUDED = [/^dist\/review\/evaluation/, /^dist\/review\/search/, /^dist\/review\/r2-/, /^dist\/review\/abort-scope-evidence/];
const BUILTIN = new Set([...builtinModules, ...builtinModules.map(m => `node:${m}`)]);

const packageName = spec => spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0];

export function check(root) {
  const reasons = [], checks = {};
  if (!exists(root, 'dist/review/review-worker.js')) return result('SL21', ['required_worker_entry_missing'], checks);
  const pkg = JSON.parse(read(root, 'package.json'));
  const deps = new Set(Object.keys(pkg.dependencies ?? {}));
  const files = listFiles(root);
  if (files.some(f => f.startsWith('tests/') || f.startsWith('src/'))) reasons.push('dev_output_in_payload');
  if (files.includes('dist/review/dev-worker-bootstrap.mjs')) reasons.push('dev_bootstrap_in_payload');
  if (files.some(f => EXCLUDED.some(re => re.test(f)))) reasons.push('excluded_output_in_payload');
  if (exists(root, 'dist/servicenow/review-evidence-lifecycle.js')) {
    const life = read(root, 'dist/servicenow/review-evidence-lifecycle.js');
    if (FIXTURE_AUTHORITY.some(n => new RegExp(`export\\s+(async\\s+)?function\\s+${n}\\s*\\(`).test(life))) reasons.push('fixture_authority_retained');
  } else reasons.push('required_lifecycle_missing');
  const outside = [], undeclared = [], dangling = [];
  for (const rel of files.filter(f => f.startsWith('dist/') && (f.endsWith('.js') || f.endsWith('.mjs')))) {
    for (const e of moduleEdges(read(root, rel)).edges) {
      if (e.spec === undefined) { reasons.push('unresolved_dynamic_edge'); continue; }
      if (BUILTIN.has(e.spec)) continue;
      const target = resolveSpecifier(pkg, rel, e.spec);
      if (target) {
        if (target.path.startsWith('../') || target.path.startsWith('/')) outside.push(`${rel} -> ${e.spec}`);
        else if (!files.includes(target.path)) dangling.push(`${rel} -> ${e.spec}`);
        continue;
      }
      if (!deps.has(packageName(e.spec))) undeclared.push(`${rel} -> ${e.spec}`);
    }
  }
  if (outside.length) reasons.push('foreign_dist_boundary_violation');
  if (undeclared.length) reasons.push('dev_loader_boundary_violation');
  if (dangling.length) reasons.push('dangling_relative_edge');
  Object.assign(checks, { files: files.length, outside, undeclared, dangling });
  return result('SL21', reasons, checks);
}
