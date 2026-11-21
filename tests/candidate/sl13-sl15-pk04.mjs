// AP5-SL13..SL15 (P+, PK04): the packaged worker, the MCP review handler and the fixture boundary on
// the extracted candidate with its production dependencies attached. The packaged smoke fixtures of
// this repository are run against the candidate's dist from a temporary directory (nothing is written
// into the candidate). Reason codes for SL13 follow AP5-MT49..MT51.
import { exists, read, runAttachedFixture, result } from './lib.mjs';

export async function sl13(root) {
  const reasons = [], checks = {};
  if (!exists(root, 'dist/review/review-worker.js')) reasons.push('required_worker_entry_missing');
  if (!exists(root, 'dist/servicenow/review-evidence-lifecycle.js')) reasons.push('required_lifecycle_missing');
  const pkg = JSON.parse(read(root, 'package.json'));
  const missing = Object.keys(pkg.dependencies ?? {}).filter(d => !exists(root, `node_modules/${d}/package.json`));
  if (missing.length) { reasons.push('required_prod_dependency_missing'); checks.missing_dependencies = missing; }
  const dev = ['tsx', 'typescript', 'vitest'].filter(d => exists(root, `node_modules/${d}/package.json`));
  if (dev.length) { reasons.push('dev_dependency_installed'); checks.dev_dependencies = dev; }
  if (reasons.length) return result('SL13', reasons, checks);
  const r = runAttachedFixture(root, 'compiled-worker-smoke.mjs', 'Compiled worker default entry: analysis + aggregation PASS');
  checks.worker_smoke = r;
  if (!r.ok) reasons.push('worker_analysis_failed');
  return result('SL13', reasons, checks);
}

export async function sl14(root) {
  const reasons = [], checks = {};
  if (!exists(root, 'dist/server.js')) return result('SL14', ['required_server_entry_missing'], checks);
  const r = runAttachedFixture(root, 'compiled-review-mcp-smoke.mjs', 'Packaged MCP review: registration + dispatch + worker PASS');
  checks.mcp_smoke = r;
  if (!r.ok) reasons.push('mcp_review_handler_failed');
  return result('SL14', reasons, checks);
}

export async function sl15(root) {
  const reasons = [], checks = {};
  if (!exists(root, 'dist/servicenow/review-evidence-lifecycle.js')) return result('SL15', ['required_lifecycle_missing'], checks);
  const r = runAttachedFixture(root, 'compiled-fixture-boundary.mjs', 'Packaged fixture boundary: isolated exports + private release binding PASS');
  checks.fixture_boundary = r;
  if (!r.ok) reasons.push('fixture_boundary_failed');
  return result('SL15', reasons, checks);
}
