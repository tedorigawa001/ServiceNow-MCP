// AP5-SL16 (P0, PK01): the legacy fake I/O module and every edge to it are absent from the
// extracted candidate. Reason codes follow AP5-MT01..MT10. Static only; nothing is executed.
import { listFiles, read, exists, resolveRelative, resolveSpecifier, moduleEdges, declarationEdges, mapContents, result } from './lib.mjs';

const FAKE = 'dist/servicenow/review-composition-fake-io';
const NAME = 'review-composition-fake-io';
const SESSION = 'dist/servicenow/bounded-read';

export function check(root) {
  const reasons = [], checks = {};
  if (!exists(root, `${SESSION}.js`)) return result('SL16', ['required_session_missing'], checks);
  const pkg = JSON.parse(read(root, 'package.json'));
  const files = listFiles(root);
  for (const [suffix, code] of [['.js', 'fake_js_present'], ['.d.ts', 'fake_declaration_present'],
    ['.js.map', 'fake_js_map_present'], ['.d.ts.map', 'fake_declaration_map_present']]) {
    if (files.includes(FAKE + suffix)) reasons.push(code);
  }
  const unresolved = [];
  for (const rel of files.filter(f => f.endsWith('.js') || f.endsWith('.mjs'))) {
    for (const e of moduleEdges(read(root, rel)).edges) {
      if (e.spec === undefined) { unresolved.push(rel); continue; }
      const target = resolveSpecifier(pkg, rel, e.spec);
      if (target?.path !== `${FAKE}.js`) continue;
      if (target.alias || e.alias) reasons.push('fake_aliased_edge');
      else reasons.push({ static: 'fake_static_edge', reexport: 'fake_reexport_edge', dynamic: 'fake_dynamic_edge' }[e.kind]);
    }
  }
  // An unresolved dynamic edge cannot prove absence (AP5-MT08: unresolved alone never passes).
  if (unresolved.length) reasons.push('unresolved_dynamic_edge');
  for (const rel of files.filter(f => f.endsWith('.d.ts'))) {
    if (declarationEdges(read(root, rel)).some(s => resolveRelative(rel, s)?.replace(/\.js$/, '') === FAKE)) reasons.push('fake_type_edge');
  }
  for (const rel of files.filter(f => f.endsWith('.map'))) {
    const { sources, contents } = mapContents(read(root, rel));
    if (sources.some(s => s.includes(NAME)) || contents.some(c => c.includes(NAME))) reasons.push('fake_map_source_edge');
  }
  checks.files = files.length; checks.unresolved_dynamic = unresolved;
  return result('SL16', reasons, checks);
}
