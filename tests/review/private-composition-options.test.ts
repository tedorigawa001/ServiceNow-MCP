// AP03: option shapes of the fixed synchronous preparation that the adopted input policy names (C02-C05).
// An outer Proxy is refused before any reflection, only own data values of `signal` and `limits` are used,
// and an own `synthetic_io` is refused before the signal, snapshot, provider or input is looked at.
import {afterEach,beforeEach,expect,it,vi} from 'vitest';
import {BoundedReadError,BoundedReadSession,type ReadSnapshot} from '../../src/servicenow/bounded-read.js';

const id='a'.repeat(32),input={update_set_sys_id:id};
const snapshot=(change:Partial<ReadSnapshot>={}):ReadSnapshot=>({instanceUrl:'https://synthetic.invalid',authMode:'per-user',perUserBearerToken:'PRIVATE_TOKEN',oauth:{clientId:'unused'},...change});
const prepare=(options?:unknown,from:ReadSnapshot=snapshot(),target:unknown=input)=>BoundedReadSession.prepareNewReviewComposition(from,target,options as never);
const aborted=()=>{const abort=new AbortController();abort.abort();return abort.signal;};

/** The call must throw synchronously; a returned value (a Promise included) is a failure. */
function refusal(call:()=>unknown):string{
  let returned:unknown;
  try{returned=call();}catch(error){expect(error).toBeInstanceOf(BoundedReadError);return (error as BoundedReadError).code;}
  throw Error(`not refused: ${typeof returned}`);
}
/** Nothing is left behind, and a later ordinary preparation still succeeds. */
function expectReleased(){
  expect(vi.getTimerCount()).toBe(0);
  expect(prepare()).toMatchObject({state:'constructor_bound',cleanup:'closed'});
  expect(vi.getTimerCount()).toBe(0);
}

beforeEach(()=>{vi.useFakeTimers();});
afterEach(()=>{vi.restoreAllMocks();vi.useRealTimers();});

it('accepts empty options without a prototype',()=>{
  expect(prepare(Object.create(null))).toMatchObject({state:'constructor_bound',phase_reserve_ms:10000,cleanup:'closed'});
  expectReleased();
});
it('uses the own signal and limits of options without a prototype',()=>{
  const options=(signal:AbortSignal)=>Object.assign(Object.create(null),{signal,limits:{deadlineMs:6000}});
  expect(prepare(options(new AbortController().signal))).toMatchObject({state:'constructor_bound',phase_reserve_ms:1000,cleanup:'closed'});
  expect(refusal(()=>prepare(options(aborted())))).toBe('cancelled');
  expectReleased();
});
it('uses own values and never reads inherited getters of the same names',()=>{
  let reads=0;const proto={};
  for(const key of ['signal','limits'])Object.defineProperty(proto,key,{enumerable:true,get(){reads++;throw Error('PRIVATE_GETTER');}});
  const options=(signal:AbortSignal)=>Object.create(proto,{signal:{value:signal,enumerable:true},limits:{value:{deadlineMs:6000},enumerable:true}});
  expect(prepare(options(new AbortController().signal))).toMatchObject({state:'constructor_bound',phase_reserve_ms:1000,cleanup:'closed'});
  expect(refusal(()=>prepare(options(aborted())))).toBe('cancelled');
  expect(reads).toBe(0);expectReleased();
});

it.each([['enumerable',true],['non-enumerable',false]] as const)('refuses an own %s symbol key',(_name,enumerable)=>{
  expect(refusal(()=>prepare(Object.defineProperty({},Symbol('synthetic_io'),{value:undefined,enumerable})))).toBe('invalid_input');
  expectReleased();
});

it.each([['enumerable getter',true,true],['non-enumerable getter',false,true],['setter only',true,false]] as const)('refuses an own synthetic_io accessor without calling it: %s',(_name,enumerable,readable)=>{
  const get=vi.fn(()=>undefined),set=vi.fn();
  expect(refusal(()=>prepare(Object.defineProperty({},'synthetic_io',readable?{enumerable,get,set}:{enumerable,set})))).toBe('invalid_input');
  expect(get).not.toHaveBeenCalled();expect(set).not.toHaveBeenCalled();expectReleased();
});

it('refuses a transparent outer Proxy of otherwise accepted options',()=>{
  expect(prepare({limits:{deadlineMs:6000}})).toMatchObject({phase_reserve_ms:1000});
  expect(refusal(()=>prepare(new Proxy({limits:{deadlineMs:6000}},{})))).toBe('invalid_input');
  expectReleased();
});
it('refuses a revoked outer Proxy',()=>{
  const {proxy,revoke}=Proxy.revocable({},{});revoke();
  expect(refusal(()=>prepare(proxy))).toBe('invalid_input');
  expectReleased();
});
it('refuses an outer Proxy with throwing traps before any trap runs',()=>{
  const trap=vi.fn(()=>{throw Error('PRIVATE_TRAP');});
  const proxy=new Proxy({},{get:trap,has:trap,ownKeys:trap,getOwnPropertyDescriptor:trap,getPrototypeOf:trap});
  expect(refusal(()=>prepare(proxy))).toBe('invalid_input');
  expect(trap).not.toHaveBeenCalled();expectReleased();
});

// Each pair runs the other fault alone first, so the change of the result shows which check came first.
it('refuses synthetic_io ahead of an already aborted signal',()=>{
  expect(refusal(()=>prepare({signal:aborted()}))).toBe('cancelled');
  expect(refusal(()=>prepare({signal:aborted(),synthetic_io:undefined}))).toBe('invalid_input');
  expectReleased();
});
it('refuses synthetic_io before a throwing release policy provider is called',()=>{
  const provider=vi.fn(()=>{throw Error('PRIVATE_PROVIDER');}),from=snapshot({reviewReleaseConfigProvider:provider});
  expect(refusal(()=>prepare({},from))).toBe('config_invalid');expect(provider).toHaveBeenCalledTimes(1);
  provider.mockClear();
  expect(refusal(()=>prepare({synthetic_io:undefined},from))).toBe('invalid_input');expect(provider).not.toHaveBeenCalled();
  expectReleased();
});
it('refuses synthetic_io ahead of a snapshot with an unusable authentication mode',()=>{
  const from=snapshot({authMode:'impersonation'});
  expect(refusal(()=>prepare({},from))).toBe('authentication_failed');
  expect(refusal(()=>prepare({synthetic_io:undefined},from))).toBe('invalid_input');
  expectReleased();
});
it('refuses synthetic_io before the review input is read',()=>{
  const read=vi.fn(()=>id),target=Object.defineProperty({},'update_set_sys_id',{enumerable:true,get:read});
  expect(prepare({},snapshot(),target)).toMatchObject({state:'constructor_bound'});expect(read).toHaveBeenCalled();
  read.mockClear();
  expect(refusal(()=>prepare({synthetic_io:undefined},snapshot(),target))).toBe('invalid_input');expect(read).not.toHaveBeenCalled();
  expectReleased();
});
