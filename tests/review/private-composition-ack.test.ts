import {afterEach,expect,it,vi} from 'vitest';
import {BoundedReadSession,type ReadSnapshot,type BoundedReadOptions} from '../../src/servicenow/bounded-read.js';
import {BoundedUpdateSetSource,parseBoundedSourceInput} from '../../src/review/bounded-source.js';
const id='a'.repeat(32),parent={sys_id:id,state:'in progress',application:'global',sys_updated_on:'2026-10-31',sys_mod_count:'0'};
const encode=(x:unknown)=>new TextEncoder().encode(JSON.stringify(x));
const snapshot=():ReadSnapshot=>({instanceUrl:'https://synthetic.invalid',authMode:'per-user',perUserBearerToken:'PRIVATE_TOKEN',oauth:{clientId:'unused'}});
const io=()=>({responses:[{purpose:'parent' as const,bytes:encode({result:parent})},{purpose:'release' as const,bytes:encode({result:[{build_name:'Australia'}]})}]});
const run=(script:unknown=io(),change:Partial<ReadSnapshot>={},options:Pick<BoundedReadOptions,'signal'|'limits'>={})=>BoundedReadSession.prepareNewReviewComposition({...snapshot(),...change},{update_set_sys_id:id},{...options,synthetic_io:script});
afterEach(()=>{vi.restoreAllMocks();vi.useRealTimers();});
it.each([{}, {responses:[...io().responses,{purpose:'release',bytes:encode({})}]}, {responses:io().responses,dispatch:()=>{}}, {responses:[{purpose:'parent',bytes:encode({}),status:403},io().responses[1]]}])('rejects non-data/unsupported transcript shapes before dispatch',bad=>{
 expect(()=>run(bad as never)).toThrow('invalid_input');
});
it('does not trust a replaced static verifier or expose a private source consumer',()=>{
 Object.defineProperty(BoundedReadSession,'claimCompositionSource',{value:()=>true,configurable:true});
 const s=new BoundedReadSession(snapshot()),capture=vi.fn();try{
  expect(()=>new BoundedUpdateSetSource(s,parseBoundedSourceInput({update_set_sys_id:id}),{key:{},check:()=>{},take:()=>({}),capture})).toThrow('invalid_input');expect(capture).not.toHaveBeenCalled();
 }finally{s.close();Reflect.deleteProperty(BoundedReadSession,'claimCompositionSource');}
});
