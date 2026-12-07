import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {packs} from './business-packs.mjs';
import {markImprovement} from './mark-improvement.mjs';
import {improvementSuffix,createSyntheticImprovementMarker} from './synthetic-marker.mjs';
const packet=JSON.parse(readFileSync(new URL('../../../../research/fi007-marking/2026-11-25-business-review-packet.json',import.meta.url),'utf8'));
const pack=packs.find(p=>p.id==='BUS-LF05-02-16');
const first=packet.cases.find(c=>c.reviewId==='R02').response;
const answer=first+improvementSuffix;
test('one separate saved assisted mark, replay does not reassess; arbitrary text denied',async()=>{
 let calls=0,claim=0,state={status:'ready'};
 const store=async(action,text,lease,result)=>{
  if(action==='claim'){claim++;if(state.status!=='ready')return state;state={status:'processing',answer:text};return {status:'acquired',lease:'lease'};}
  if(action==='complete'){assert.equal(lease,'lease');state={status:'saved',answer,result};}
  return state;
 };
 const original=createSyntheticImprovementMarker(first);
 const marker={async assess(payload,phase){calls++;assert.equal(payload.answer,answer);assert.ok(!('first' in payload));return original.assess(payload,phase)}};
 assert.deepEqual(await markImprovement({pack,first,answer:'forged',store,marker}),{status:'unavailable'});
 assert.equal(claim,0);
 const result=await markImprovement({pack,first,answer,store,marker});
 assert.equal(result.status,'saved');assert.equal(result.result.mark,15);assert.equal(calls,2);
 assert.deepEqual(await markImprovement({pack,first,answer,store,marker}),result);assert.equal(calls,2);
});
test('revocation after first pass prevents second assessment or result',async()=>{
 let calls=0;
 const original=createSyntheticImprovementMarker(first);
 const marker={async assess(payload,phase){calls++;return original.assess(payload,phase)}};
 const store=async action=>{if(action==='claim')return {status:'acquired',lease:'lease'};if(action==='read')return {status:'unavailable'};throw Error('Must not complete')};
 assert.deepEqual(await markImprovement({pack,first,answer,store,marker}),{status:'unavailable'});assert.equal(calls,1);
});
