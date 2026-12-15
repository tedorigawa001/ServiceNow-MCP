import {afterEach,expect,it,vi} from 'vitest';
import {runNativeDiagnosticFaultFixture} from '../../src/review/abort-scope-evidence-native-diagnostic-injected.js';
import {nativeCleanupFactsEligible} from '../../src/review/abort-scope-evidence-native-diagnostic-facts.js';

afterEach(()=>vi.restoreAllMocks());

it.each(['copy_terminal','foreign_terminal','copy_cleanup','foreign_anchor'])('keeps positive copied facts non-authoritative for %s',async scenario=>{
  const facts={reader_owned:false,closed_captured:false,read_started:false,read_pending:false,cancel:'not_applicable',closed:'not_applicable',release:'not_applicable'} as const;
  expect(nativeCleanupFactsEligible(false,{disposition:'confirmed',kind:'no_body',reason:null,wait_issue:null,facts:{...facts}},
    {get_reader:0,closed:0,cancel:0,release_lock:0,read:0})).toBe(true);
  const r=await runNativeDiagnosticFaultFixture({scenario});if(!r.ok)throw Error('fixture');
  const observed=r.diagnostic.upper.slots.release.cleanup.native;if(!observed)throw Error('cleanup fixture');
  expect(nativeCleanupFactsEligible(false,observed,r.diagnostic.operations)).toBe(true);
  expect(r.diagnostic.counts).toEqual({issued:1,consume_attempts:1,consumed:0});
  expect(r.diagnostic.upper.refusal?.code).toBe('evidence_binding_mismatch');expect(r.diagnostic.token_held).toBe(false);
});
