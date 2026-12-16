import {afterEach,expect,it,vi} from 'vitest';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
import {createInjectedNativeDiagnosticWorkflow as create} from '../../src/review/abort-scope-evidence-native-diagnostic-injected.js';
import {createNativeDiagnosticState,permissions} from '../../src/review/abort-scope-evidence-native-diagnostic-state.js';
import {verifyRecovery,verifyRecoveryMutants} from './fixtures/native-construction-recovery-model.mjs';

afterEach(()=>vi.restoreAllMocks());
// LM03 keeps its refusal class private; the model only needs a class with the same code contract.
class ModelRefusal extends Error {constructor(readonly code:string){super(code);}}

it('returns a stopped failure-only owner when a retained origin cannot be frozen',async()=>{
  const freeze=Object.freeze,read=vi.fn(()=>({remaining_ms:60000})),schedule=vi.fn(()=>()=>{});
  let origins=0;
  const spy=vi.spyOn(Object,'freeze').mockImplementation((value:unknown)=>{
    // State owns eight origin leaves; the ninth is the legacy control-preparation origin.
    if(value&&typeof value==='object'&&Object.getPrototypeOf(value)===null&&Reflect.ownKeys(value).length===0&&++origins===9)
      throw Error('PRIVATE_CONSTRUCTION_SECRET');
    return freeze(value);
  });
  let owner:ReturnType<typeof create>;
  try { owner=create({fake_io:true,deadline_ms:60000,budget:{read},schedule}); }
  finally { spy.mockRestore(); }
  const copy=owner!.diagnostics();expect(copy.upper.primary?.code).toBe('internal_review_error');
  expect(copy.phase).toBe('closed');expect(copy.upper.teardown).toBe('not_started');
  expect(copy.upper.slots.release.http).toBeNull();expect(copy.upper.slots.release.cleanup.phase).toBe('not_started');
  expect(await owner!.close()).toBe(copy);expect(await owner!.execute(undefined,undefined)).toBe(copy);
  expect(owner!.diagnostics()).toBe(copy);expect(read).not.toHaveBeenCalled();expect(schedule).not.toHaveBeenCalled();
  expect(JSON.stringify(copy)).not.toContain('PRIVATE_CONSTRUCTION_SECRET');
});

it('retains fixed construction prefixes, refuses copy failure and never generates or dispatches a JoinCell',async()=>{
  const source=readFileSync(new URL('../../src/review/abort-scope-evidence-native-diagnostic-injected.ts',import.meta.url),'utf8');
  const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
  expect(await verifyRecovery(js,createNativeDiagnosticState,ModelRefusal,permissions)).toEqual({scenarios:24,bootstrap:5,partial:6,read:0,schedule:0,activeJoins:0,dispatches:0});
});

it('rejects six independently wrong recovery implementations rather than syntax failures',async()=>{
  const source=readFileSync(new URL('../../src/review/abort-scope-evidence-native-diagnostic-injected.ts',import.meta.url),'utf8');
  const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
  expect(await verifyRecoveryMutants(js,createNativeDiagnosticState,ModelRefusal,permissions)).toBe(6);
});

it('rejects failed failure-copy creation without retrying after the fault is removed',async()=>{
  const freeze=Object.freeze;let origins=0,copies=0;
  const spy=vi.spyOn(Object,'freeze').mockImplementation((value:unknown)=>{
    if(value&&typeof value==='object'&&Object.getPrototypeOf(value)===null&&Reflect.ownKeys(value).length===0&&++origins===9)
      throw Error('PRIVATE_ORIGIN');
    if(value&&typeof value==='object'&&(value as {kind?:string}).kind==='injected_native_diagnostic_workflow') { copies++;throw Error('PRIVATE_COPY'); }
    return freeze(value);
  });
  let owner:ReturnType<typeof create>;
  try {owner=create({fake_io:true,deadline_ms:60000,budget:{read:()=>{throw Error('NO_BUDGET');}},schedule:()=>{throw Error('NO_SCHEDULER');}});}
  finally {spy.mockRestore();}
  expect(copies).toBe(1);expect(()=>owner!.diagnostics()).toThrow('internal_review_error');
  await expect(owner!.close()).rejects.toThrow('internal_review_error');await expect(owner!.execute(undefined,undefined)).rejects.toThrow('internal_review_error');
  owner!.stop();await expect(owner!.close()).rejects.toThrow('internal_review_error');expect(copies).toBe(1);
});

it('routes constructor input rejection to the same sealed failure copy without inventing teardown or a second rejection',async()=>{
  const read=vi.fn(()=>({remaining_ms:60000})),schedule=vi.fn(()=>()=>{});
  const window={purpose:'release',ordinal:1,window_origin_ms:60000,cleanup_floor_ms:50000} as const;
  for(const raw of [{fake_io:true,deadline_ms:60000,budget:{read},schedule,session:{}},{fake_io:true,deadline_ms:60001,budget:{read},schedule}]){
    const owner=create(raw as never),before=owner.diagnostics();
    expect(before.phase).toBe('closed');expect(before.upper.sealed).toBe(true);expect(before.upper.primary?.code).toBe('invalid_input');
    expect(before.upper.teardown).toBe('not_started');expect(before.request_rejected).toBeNull();
    const first=await owner.execute(new Response(null,{status:403}),window),second=await owner.execute(new Response(null,{status:403}),window);
    expect(first).toBe(before);expect(second).toBe(before);expect(await owner.close()).toBe(before);
  }
  expect(read).not.toHaveBeenCalled();expect(schedule).not.toHaveBeenCalled();
});

it('does not fall back to the normal snapshot when copy creation fails after the normal aggregate exists',async()=>{
  const freeze=Object.freeze,read=vi.fn(()=>({remaining_ms:60000})),schedule=vi.fn(()=>()=>{});let copies=0;
  const spy=vi.spyOn(Object,'freeze').mockImplementation((value:unknown)=>{
    if(value&&typeof value==='object'&&['execute','stop','close','diagnostics'].every(k=>Object.hasOwn(value,k))&&Reflect.ownKeys(value).length===4&&
      (value as {stop:unknown}).stop!==undefined&&!Object.hasOwn(value,'kind')&&typeof (value as {diagnostics:unknown}).diagnostics==='function'&&
      (value as {diagnostics:{name:string}}).diagnostics.name==='snapshot') throw Error('PRIVATE_NORMAL');
    if(value&&typeof value==='object'&&(value as {kind?:string}).kind==='injected_native_diagnostic_workflow'){copies++;throw Error('PRIVATE_COPY');}
    return freeze(value);
  });
  let owner:ReturnType<typeof create>;
  try {owner=create({fake_io:true,deadline_ms:60000,budget:{read},schedule});}
  finally {spy.mockRestore();}
  expect(copies).toBe(1);expect(()=>owner!.diagnostics()).toThrow('internal_review_error');
  await expect(owner!.execute(new Response(null,{status:403}),{purpose:'release',ordinal:1,window_origin_ms:60000,cleanup_floor_ms:50000})).rejects.toThrow('internal_review_error');
  await expect(owner!.close()).rejects.toThrow('internal_review_error');expect(copies).toBe(1);
  expect(read).not.toHaveBeenCalled();expect(schedule).not.toHaveBeenCalled();
});
