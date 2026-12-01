import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {packs} from './business-packs.mjs';
import {questionFingerprint,eligiblePack,markFirstAnswer,decideMark,buildMarkRequest,METHOD} from './mark-first-answer.mjs';
const packet=JSON.parse(readFileSync(new URL('../../../../research/fi007-marking/2026-11-25-business-review-packet.json',import.meta.url),'utf8'));
const pack=packs.find(p=>p.id==='BUS-LF05-02-16');
const answer=packet.cases.find(c=>c.reviewId==='R02').response;
const owner='11111111-1111-4111-8111-111111111111';
const attemptId='22222222-2222-4222-8222-222222222222';
const now=()=>Date.parse('2026-11-30T12:00:00Z');
const fp=await questionFingerprint(pack);
const input={attemptId,contentFingerprint:fp,questionId:pack.id,revision:3};
const actor={userId:owner,permanent:true,synthetic:true};
const question={id:pack.id,course_id:pack.courseId,paper_number:pack.paper,topic_id:pack.topicId,question_prompt:pack.prompt,stimulus:pack.context,marks_style:pack.maxMark,status:'published',original_training_only:true,content_fingerprint:fp};
const row={user_id:owner,course_id:pack.courseId,question_id:pack.id,attempt_id:attemptId,content_fingerprint:fp,revision:3,phase:'submitted',draft_text:'',first_answer_text:answer,submitted_at:'2026-11-30T11:00:00Z',expires_at:'2026-12-13T11:00:00Z'};
const candidate=(reviewId,mark=14,level=4)=>({reviewId,mark,level,evidenceIds:['S1'],rationale:'Synthetic structural fixture for a relevant explanation.',improvement:'Synthetic structural fixture for developing a conclusion.',findings:pack.criteria.map(c=>({id:c.id,status:mark?'partial':'not_demonstrated',reason:'Synthetic contract fixture only',evidenceIds:mark?['S1']:[]}))});
const pass=(id,mark=14,level=4)=>({requestId:'provider-'+id,modelVersion:'synthetic-fixture-v1',status:'completed',candidate:candidate(id,mark,level)});
function fixture(){
 let member=true,attempt={...row},q={...question},calls=0,reads=0,ids=0;
 const jobs=new Map();
 const store={
  async isSyntheticMember(id){return member&&id===owner;},
  async loadQuestion(){reads++;return q;},
  async loadAttempt(binding){reads++;return binding.userId===owner?attempt:null;},
  async claim(key,binding){
   if(!member||binding.userId!==owner||binding.revision!==attempt.revision||binding.contentFingerprint!==q.content_fingerprint)return {status:'denied'};
   const previous=jobs.get(key);
   if(previous)return previous.result?{status:'terminal',result:previous.result}:{status:'pending'};
   jobs.set(key,{lease:'unique-lease',binding});return {status:'acquired',lease:'unique-lease'};
  },
  async complete(key,lease,result,binding){
   const job=jobs.get(key);
   if(!member||!job||job.lease!==lease||job.result||attempt.phase!=='submitted'||attempt.revision!==binding.revision||Date.parse(attempt.expires_at)<=now()||q.content_fingerprint!==binding.contentFingerprint)return false;
   job.result=result;return true;
  }
 };
 const marker={async assess(payload){calls++;assert.ok(!('userId' in payload));assert.ok(!('attemptId' in payload));assert.equal(payload.answer,answer);return pass(payload.reviewId);}};
 const request=(overrides={})=>markFirstAnswer({mode:'synthetic',actor,input,store,marker,now,newId:()=>String(++ids),...overrides});
 return {store,marker,request,jobs,calls:()=>calls,reads:()=>reads,revoke:()=>{member=false},attempt:patch=>{attempt={...attempt,...patch}},question:patch=>{q={...q,...patch}}};
}
test('only exact two published source packs can be selected; source content mutation rejected',async()=>{
 assert.equal(packs.length,2);
 for(const p of packs){
  assert.deepEqual(p.candidateBands,packet.packs.find(q=>q.id===p.id).candidateBands);
  const fingerprint=await questionFingerprint(p);assert.match(fingerprint,/^[a-f0-9]{64}$/);
  assert.equal((await eligiblePack({id:p.id,course_id:p.courseId,paper_number:p.paper,topic_id:p.topicId,question_prompt:p.prompt,stimulus:p.context,marks_style:p.maxMark,status:'published',original_training_only:true,content_fingerprint:fingerprint})).id,p.id);
 }
 assert.equal(await eligiblePack({...question,question_prompt:question.question_prompt+' changed'}),null);
 assert.equal(await eligiblePack({...question,content_fingerprint:'0'.repeat(64)}),null);
 assert.equal(await eligiblePack({...question,status:'held'}),null);
});
test('unauthorised identities, non-synthetic mode and browser answer/mark injection deny before any source read',async()=>{
 const f=fixture();
 for(const overrides of [{mode:'live'},{actor:null},{actor:{...actor,synthetic:false}},{actor:{...actor,permanent:false}},{actor:{...actor,userId:attemptId}},{input:{...input,answer:'tampered'}},{input:{...input,mark:16}}]){
  assert.deepEqual(await f.request(overrides),{status:'unavailable'});
 }
 assert.equal(f.reads(),0);assert.equal(f.calls(),0);assert.equal(f.jobs.size,0);
});
test('wrong owner, draft, completed, stale fingerprint, expired or stale revision never reaches marker',async()=>{
 for(const patch of [{user_id:attemptId},{phase:'draft'},{phase:'completed'},{content_fingerprint:'0'.repeat(64)},{expires_at:'2026-11-29T00:00:00Z'},{revision:4},{first_answer_text:'short'}]){
  const f=fixture();f.attempt(patch);assert.deepEqual(await f.request(),{status:'unavailable'});assert.equal(f.calls(),0);
 }
 const f=fixture();f.question({marks_style:25});assert.equal((await f.request()).status,'unavailable');assert.equal(f.calls(),0);
});
test('two fresh passes, primary mark and corroboration, no source quote or raw answer in result, terminal replay no extra calls',async()=>{
 const f=fixture(),result=await f.request();
 assert.equal(result.status,'marked');assert.equal(result.mark,14);assert.equal(result.maxMark,16);
 assert.deepEqual(result.corroboration,[14,14]);assert.equal(result.calibration,'private_uncalibrated');assert.equal(result.method,METHOD);
 assert.equal(f.calls(),2);assert.equal(f.jobs.size,1);
 assert.ok(!JSON.stringify(result).includes(answer));assert.ok(!('findings' in result));assert.ok(!('quote' in result));
 assert.deepEqual(await f.request(),result);assert.equal(f.calls(),2);
});
test('concurrent request is pending and cannot claim another model call',async()=>{
 const f=fixture();let release,started;
 const entered=new Promise(r=>{started=r});const wait=new Promise(r=>{release=r});
 const original=f.marker.assess;
 f.marker.assess=async(payload)=>{if(f.calls()===0){started();await wait;}return original(payload);};
 const first=f.request();await entered;
 assert.deepEqual(await f.request(),{status:'processing'});release();
 assert.equal((await first).status,'marked');assert.equal(f.calls(),2);
});
test('invalid first output is held without second provider call or new retry after failure',async()=>{
 const f=fixture(),original=f.marker.assess;
 f.marker.assess=async(payload)=>({...await original(payload),candidate:candidate('other-id')});
 const result=await f.request();assert.equal(result.status,'review_required');assert.equal(result.mark,null);
 assert.equal(f.calls(),1);assert.deepEqual(await f.request(),result);assert.equal(f.calls(),1);
});
test('disagreement, same request provenance, missing evidence, uncertainty and out of bounds never return a numerical mark',()=>{
 const ids=['a','b'];
 for(const passes of [[pass('a'),pass('b',11,3)],[pass('a'),pass('b',16,4)],[pass('a'),{...pass('b'),requestId:'provider-a'}],[pass('a'),{...pass('b'),candidate:{...candidate('b'),evidenceIds:['S999']}}],[pass('a'),{...pass('b'),candidate:{...candidate('b'),findings:pack.criteria.map(c=>({id:c.id,status:'uncertain',reason:'Uncertain fixture',evidenceIds:[]}))}}],[pass('a'),pass('b',17,4)]]){
  const result=decideMark(pack,answer,ids,passes);assert.equal(result.status,'review_required');assert.equal(result.mark,null);
 }
 assert.equal(decideMark(pack,answer,ids,[pass('a',0,0),pass('b',0,0)]).mark,0);
 assert.equal(decideMark(pack,answer,ids,[pass('a',14,4),pass('b',15,4)]).mark,14);
});
test('revocation or deletion during assessment withholds result and blocks further calls',async()=>{
 const f=fixture(),original=f.marker.assess;
 f.marker.assess=async(payload)=>{const r=await original(payload);f.revoke();return r;};
 assert.deepEqual(await f.request(),{status:'unavailable'});assert.equal(f.calls(),1);
 assert.deepEqual(await f.request(),{status:'unavailable'});
 const g=fixture(),other=g.marker.assess;
 g.marker.assess=async(payload)=>{const r=await other(payload);if(g.calls()===2)g.attempt({phase:'completed'});return r;};
 assert.deepEqual(await g.request(),{status:'unavailable'});assert.equal(g.calls(),2);
});
test('raw provider exceptions are not retained or exposed',async()=>{
 const f=fixture();
 f.marker.assess=async()=>{throw Error('synthetic sensitive provider text');};
 const result=await f.request();assert.equal(result.status,'review_required');assert.equal(result.mark,null);
 assert.ok(!JSON.stringify([...f.jobs.values()]).includes('synthetic sensitive provider text'));
});
test('real request payload contains original criteria and passages, no answer from another question or model prior',()=>{
 const payload=buildMarkRequest(pack,answer,'review-1');
 assert.equal(payload.question.id,pack.id);assert.equal(payload.answer,answer);
 assert.equal(payload.question.levels.length,pack.candidateBands.length);
 assert.equal(payload.evidenceSpans[0].id,'S1');
 assert.ok(!JSON.stringify(payload).includes('referenceMark'));
});
