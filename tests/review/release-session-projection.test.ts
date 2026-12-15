import {afterEach,expect,it,vi} from 'vitest';
import {BoundedReadSession,type ReadSnapshot} from '../../src/servicenow/bounded-read.js';
import {BoundedUpdateSetSource} from '../../src/review/bounded-source.js';

const id='a'.repeat(32),origin='https://synthetic.invalid';
const encode=(value:unknown)=>new TextEncoder().encode(JSON.stringify(value));
const script=()=>({responses:[
  {purpose:'parent' as const,bytes:encode({result:{sys_id:id,state:'in progress',application:'global',sys_updated_on:'2026-11-01',sys_mod_count:'0'}})},
  {purpose:'release' as const,bytes:encode({result:[{build_name:'Australia'}]})},
]});
const snapshot=():ReadSnapshot=>({instanceUrl:origin,authMode:'per-user',perUserBearerToken:'PRIVATE_TOKEN',oauth:{clientId:'unused',clientSecret:''}});
afterEach(()=>{vi.restoreAllMocks();vi.useRealTimers();});
it('does not replace the ordinary source decision or invoke the new projection on that route',async()=>{
  const getter=vi.spyOn(BoundedReadSession.prototype,'deadlineMs','get').mockReturnValue(1),io=script();
  let next=0;const fetcher=vi.fn<typeof fetch>(async()=>new Response(io.responses[next++].bytes,{status:200}));
  const session=new BoundedReadSession(snapshot(),{fetch:fetcher});
  try{
    const source=new BoundedUpdateSetSource(session,{update_set_sys_id:id,max_records:20});
    await source.readParent();expect((await source.resolveRelease()).release_match).toBe('matched');
    expect(getter).not.toHaveBeenCalled();expect(session.stats().requests).toBe(2);
  }finally{session.close();}
});
