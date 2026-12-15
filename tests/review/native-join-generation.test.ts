import {afterEach,expect,it,vi} from 'vitest';
import {createInjectedNativeDiagnosticWorkflow} from '../../src/review/abort-scope-evidence-native-diagnostic-injected.js';

afterEach(()=>{vi.restoreAllMocks();vi.unstubAllGlobals();});

it.each(['runGeneration','cleanupGeneration','joinRuntime','generationSlot'])('adds no caller adoption field %s',async key=>{
  const read=vi.fn(()=>({remaining_ms:60000})),schedule=vi.fn(()=>()=>{});
  const owner=createInjectedNativeDiagnosticWorkflow({fake_io:true,deadline_ms:60000,budget:{read},schedule,[key]:{}} as never);
  const result=await owner.execute(null,null);expect(result.upper.primary?.code).toBe('invalid_input');
  expect(Object.values(result.operations)).toEqual([0,0,0,0,0]);expect(read).not.toHaveBeenCalled();expect(schedule).not.toHaveBeenCalled();
});
it('keeps the legacy four-method surface unchanged without a dependency read',async()=>{
  const read=vi.fn(()=>({remaining_ms:60000})),schedule=vi.fn(()=>()=>{});
  const owner=createInjectedNativeDiagnosticWorkflow({fake_io:true,deadline_ms:60000,budget:{read},schedule});
  expect(Object.keys(owner)).toEqual(['execute','stop','close','diagnostics']);expect((await owner.close()).counts.issued).toBe(0);
  expect(read).not.toHaveBeenCalled();expect(schedule).not.toHaveBeenCalled();
});
