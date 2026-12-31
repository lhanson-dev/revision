import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createOpenAiSyntheticMarker, OPENAI_MODEL } from './openai-synthetic-marker.mjs';
import { buildMarkRequest, decideMark } from './mark-first-answer.mjs';
import { packs } from './business-packs.mjs';
import { improvementSuffix } from './synthetic-marker.mjs';
import { learnerResult } from './learner-result.mjs';
const packet=JSON.parse(readFileSync(new URL('../../../../research/fi007-marking/2026-11-25-business-review-packet.json',import.meta.url),'utf8'));
const pack=packs.find(p=>p.id==='BUS-LF05-02-16');
const answer=packet.cases.find(c=>c.reviewId==='R02').response;
const ids=[crypto.randomUUID(),crypto.randomUUID()];
const payload=buildMarkRequest(pack,answer,ids[0]);
const second=buildMarkRequest(pack,answer,ids[1]);
const candidate=(reviewId,mark=14)=>({reviewId,mark,level:4,evidenceIds:['S1'],rationale:'A synthetic explanation with supporting evidence.',improvement:'Develop the conditional judgement further.',findings:pack.criteria.map(c=>({id:c.id,status:'partial',reason:'Fixture transport check',evidenceIds:['S1']}))});
const response=(reviewId,id='resp_fixture_a',overrides={})=>({id,model:OPENAI_MODEL,status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify({results:[candidate(reviewId)]})}]}],...overrides});
const json=value=>new Response(JSON.stringify(value),{status:200});
test('exact two fresh structured requests through actual mark decision, no student metadata or caller rubric',async()=>{
 const requests=[];
 const marker=createOpenAiSyntheticMarker({apiKey:'synthetic-test-placeholder',fetchImpl:async(url,opts)=>{
  assert.equal(url,'https://api.openai.com/v1/responses');
  assert.equal(opts.method,'POST');assert.equal(opts.redirect,'error');assert.ok(opts.signal);
  const body=JSON.parse(opts.body);requests.push(body);
  assert.equal(body.model,OPENAI_MODEL);assert.equal(body.store,false);assert.equal(body.max_output_tokens,3500);
  assert.equal(body.text.format.strict,true);assert.equal(body.text.format.type,'json_schema');
  assert.equal(body.reasoning.effort,'medium');assert.equal(body.tools,undefined);assert.equal(body.previous_response_id,undefined);
  assert.deepEqual(JSON.parse(body.input),[requests.length===1?payload:second]);
  return json(response(JSON.parse(body.input)[0].reviewId,'resp_fixture_'+requests.length));
 }});
 const a=await marker.assess({...payload,userId:'DO_NOT_SEND',question:{...payload.question,prompt:'FORGED'}},'primary');
 const b=await marker.assess(second,'challenge');
 assert.equal(requests.length,2);assert.notEqual(requests[0].instructions,requests[1].instructions);
 const marked=decideMark(pack,answer,ids,[a,b]);assert.equal(marked.status,'marked');assert.equal(marked.mark,14);
 assert.equal(learnerResult(marked,16,'openai').status,'marked');
 assert.deepEqual(learnerResult(marked,16,'fixture'),{status:'unavailable'});
 await assert.rejects(marker.assess(payload,'primary'),/unavailable/);assert.equal(requests.length,2);
});
test('no calls for arbitrary learner text, wrong question, unsupported phase, nonopaque review ID or missing secret',async()=>{
 let n=0;const marker=createOpenAiSyntheticMarker({apiKey:'synthetic-test-placeholder',fetchImpl:async()=>{n++;return json(response(ids[0]))}});
 for(const [p,phase] of [[{...payload,answer:'real learner text'},'primary'],[{...payload,question:{...payload.question,id:'BUS-other'}},'primary'],[payload,'challenge'],[{...payload,reviewId:'learner-email@example.invalid'},'primary']])
  await assert.rejects(marker.assess(p,phase),/unavailable/);
 assert.equal(n,0);assert.throws(()=>createOpenAiSyntheticMarker({}),/unavailable/);
});
test('withhold refusal, wrong response/model/identity, incomplete, malformed or provider failure; no automatic retry or leaked error',async()=>{
 for(const value of [
  new Response('private provider error detail',{status:429}),
  json(response(ids[0],'resp_a',{status:'incomplete'})),
  json(response(ids[0],'resp_a',{model:'unknown'})),
  json(response(ids[1])),
  json(response(ids[0],'resp_a',{output:[{content:[{type:'refusal',refusal:'hidden'}]}]})),
  json(response(ids[0],'resp_a',{output:[{content:[{type:'output_text',text:'{invalid'}]}]})),
  json(response(ids[0],'resp_a',{output:[{content:[{type:'output_text',text:JSON.stringify({results:[candidate(ids[0]),candidate(ids[0])]})}]}]}))
 ]){
  let calls=0;const marker=createOpenAiSyntheticMarker({apiKey:'synthetic-test-placeholder',fetchImpl:async()=>{calls++;return value}});
  await assert.rejects(marker.assess(payload,'primary'),/^Error: Synthetic marking provider unavailable$/);
  await assert.rejects(marker.assess(payload,'primary'),/unavailable/);assert.equal(calls,1);
 }
});

test('explicit improvement adapter accepts only the exact improved fixture, with two fresh requests',async()=>{
 const improved=answer+improvementSuffix, reviewIds=[crypto.randomUUID(),crypto.randomUUID()];
 let calls=0;
 const marker=createOpenAiSyntheticMarker({apiKey:'test',improvementFirst:answer,fetchImpl:async(_url,opts)=>{
  const p=JSON.parse(JSON.parse(opts.body).input)[0];assert.equal(p.answer,improved);assert.equal(p.reviewId,reviewIds[calls]);calls++;
  return json(response(p.reviewId,'resp_improved_'+calls));
 }});
 await assert.rejects(marker.assess(payload,'primary'),/unavailable/);
 await assert.rejects(marker.assess(buildMarkRequest(pack,improved+' arbitrary',reviewIds[0]),'primary'),/unavailable/);
 const a=await marker.assess(buildMarkRequest(pack,improved,reviewIds[0]),'primary');
 const b=await marker.assess(buildMarkRequest(pack,improved,reviewIds[1]),'challenge');
 assert.equal(decideMark(pack,improved,reviewIds,[a,b]).status,'marked');assert.equal(calls,2);
 const firstOnly=createOpenAiSyntheticMarker({apiKey:'test',fetchImpl:async()=>{throw Error('must not call')}});
 await assert.rejects(firstOnly.assess(buildMarkRequest(pack,improved,reviewIds[0]),'primary'),/unavailable/);
});
