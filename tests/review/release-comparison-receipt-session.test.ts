import {afterEach,expect,it,vi} from 'vitest';
import {BoundedReadSession,type ReadSnapshot} from '../../src/servicenow/bounded-read.js';
import {BoundedUpdateSetSource} from '../../src/review/bounded-source.js';
import {createReviewInstanceBinding} from '../../src/servicenow/review-release-config.js';
const id='a'.repeat(32),origin='https://synthetic.invalid',start='2026-11-01T00:00:00.000Z';
const snapshot=():ReadSnapshot=>({instanceUrl:origin,authMode:'per-user',perUserBearerToken:'PRIVATE_TOKEN',oauth:{clientId:'unused',clientSecret:''},reviewReleaseConfig:{instance_id:'test',assertion:{family:'Australia',instance_binding:createReviewInstanceBinding('test',origin),asserted_at:'2026-10-01T00:00:00.000Z',expires_at:'2026-12-01T00:00:00.000Z'}}});
afterEach(()=>{vi.restoreAllMocks();vi.useRealTimers();});
it('does not expose the source observation receiver through a guessed constructor key',()=>{
  const session=new BoundedReadSession(snapshot()),capture=vi.fn(),observe=vi.fn(()=>start),accept=vi.fn();
  try{
    expect(()=>new BoundedUpdateSetSource(session,{update_set_sys_id:id,max_records:20},{key:{},check:()=>{},take:()=>({}),capture,observeReleaseUtc:observe,acceptReleaseObservation:accept})).toThrow('invalid_input');
    expect(capture).not.toHaveBeenCalled();expect(observe).not.toHaveBeenCalled();expect(accept).not.toHaveBeenCalled();
  }finally{session.close();}
});
