import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makePayload,verify,agreement,inspectBasic,inspectBatch,explicitBands,inspectReferencedBatch,trialPlan} from './run-business-comparison.mjs';
import {evidenceSpans,resolveCandidate} from './evidence-references.mjs';
const packet=JSON.parse(readFileSync(new URL('./2026-11-25-business-review-packet.json',import.meta.url),'utf8'));
const ids=packet.cases.slice(0,3).map(c=>c.reviewId);
const payload=makePayload(packet,ids);
const good={results:payload.map(c=>({reviewId:c.reviewId,mark:1,level:1,quote:c.answer.slice(0,20),rationale:'Synthetic check of a structurally valid result.',improvement:'Synthetic check only, not a marking result.'}))};
test('input contains no reference marks, prior judgement or case key',()=>{assert.equal(payload.length,3);assert.ok(!JSON.stringify(payload).includes('referenceMark'));assert.ok(!JSON.stringify(payload).includes('referenceLevel'));assert.ok(!JSON.stringify(payload).includes('reviewState'));assert.throws(()=>makePayload(packet,[ids[0],ids[0]]));assert.throws(()=>makePayload(packet,['UNKNOWN']));});
test('verify valid output, reject partial, duplicate, invented quote and invalid marks',()=>{assert.equal(verify(payload,good).length,3);assert.throws(()=>verify(payload,{results:good.results.slice(1)}));assert.throws(()=>verify(payload,{results:[good.results[0],good.results[0],good.results[2]]}));assert.throws(()=>verify(payload,{results:[{...good.results[0],quote:'not contained in any answer'},...good.results.slice(1)]}));assert.throws(()=>verify(payload,{results:[{...good.results[0],mark:99},...good.results.slice(1)]}));});
test('agreement does not fabricate human calibration and reports missing pairs',()=>{const r=agreement(packet,good.results,good.results);assert.equal(r.paired,3);assert.equal(r.rows.filter(x=>x.status==='missing').length,9);assert.equal(r.humanAgreement,null);assert.equal(r.calibration,'NOT_ESTABLISHED');assert.equal(r.exact,3);});

test('both question families explicitly label every inclusive level boundary, including zero',()=>{
 for(const input of payload){
  const pack=packet.packs.find(p=>p.id===input.question.id);
  assert.deepEqual(input.question.levels,explicitBands(pack));
  for(const band of input.question.levels){
   const r={...good.results.find(x=>x.reviewId===input.reviewId),level:band.level};
   for(const mark of [band.minMark,band.maxMark])assert.equal(inspectBasic([input],{results:[{...r,mark}]}).accepted.length,1);
   for(const mark of [band.minMark-1,band.maxMark+1])assert.equal(inspectBasic([input],{results:[{...r,mark}]}).withheld[0].reason,'mark_outside_selected_band');
  }
 }
});
test('mixed batch preserves valid items and exact rejected synthetic diagnostics',()=>{
 const r=inspectBasic(payload,{results:[good.results[0],{...good.results[1],mark:99},good.results[2]]});
 assert.equal(r.accepted.length,2);assert.equal(r.withheld.length,1);assert.equal(r.withheld[0].candidateMark,99);assert.equal(r.withheld[0].candidateLevel,1);assert.equal(r.withheld[0].reason,'mark_outside_selected_band');
});
test('duplicate and missing cases are withheld; unknown IDs make batch incomplete',()=>{
 const d=inspectBasic(payload,{results:[good.results[0],good.results[0],good.results[2]]});
 assert.equal(d.accepted.length,1);assert.deepEqual(d.withheld.map(x=>x.reason),['duplicate_result_identity','missing_result']);
 assert.equal(inspectBasic(payload,{results:[...good.results,{reviewId:'foreign'}]}).issues.length,1);
 assert.equal(inspectBasic(payload,{results:[{...good.results[0],level:99},...good.results.slice(1)]}).withheld[0].reason,'unknown_level');
});
test('actual hybrid validator still withholds uncertain or unsupported criterion findings without losing valid peers',()=>{
 const results=good.results.map(r=>{const c=payload.find(x=>x.reviewId===r.reviewId);return {...r,findings:c.question.criteria.map(f=>({id:f.id,status:'partial',quotes:[r.quote],reason:'Synthetic structural fixture only'}))}});
 const invalid={...results[1],findings:results[1].findings.map((f,i)=>i===0?{...f,status:'uncertain'}:f)};
 const r=inspectBatch(payload,{results:[results[0],invalid,results[2]]},packet);
 assert.equal(r.accepted.length,2);assert.equal(r.withheld.length,1);assert.equal(r.withheld[0].reviewId,invalid.reviewId);assert.equal(r.withheld[0].reason,'semantic uncertainty requires review');
});

test('all 12 pinned synthetic answers produce verbatim source spans without losing non-whitespace text',()=>{
 let count=0;
 for(const c of packet.cases){
  const spans=evidenceSpans(c.response);count+=spans.length;
  assert.equal(new Set(spans.map(s=>s.id)).size,spans.length);
  for(const s of spans)assert.equal(c.response.slice(s.start,s.end),s.text);
  assert.equal(spans.map(s=>s.text).join(' ').replace(/\s+/g,' '),c.response.trim().replace(/\s+/g,' '));
 }
 assert.equal(count,74);
});
test('references are resolved against the current answer, never generated quotation text',()=>{
 const input=payload[0];
 const candidate={...good.results[0],quote:'invented model quotation',evidenceIds:['S1','S2'],findings:input.question.criteria.map(c=>({id:c.id,status:'partial',reason:'Synthetic structural fixture only',evidenceIds:['S1']}))};
 const resolved=resolveCandidate(input.answer,candidate);
 assert.equal(resolved.quote,input.evidenceSpans[0].text);
 assert.deepEqual(resolved.evidenceQuotes,input.evidenceSpans.slice(0,2).map(s=>s.text));
 assert.ok(resolved.findings.every(f=>f.quotes[0]===resolved.quote));
 assert.equal(resolveCandidate('Different answer. Another sentence.',candidate).quote,'Different answer.');
});
test('invalid references or semantic uncertainty withhold only the affected assessment',()=>{
 const candidates=good.results.map(r=>{const c=payload.find(x=>x.reviewId===r.reviewId);return {...r,evidenceIds:['S1'],findings:c.question.criteria.map(f=>({id:f.id,status:'partial',reason:'Synthetic structural fixture only',evidenceIds:['S1']}))}});
 for(const invalid of [
  {...candidates[1],evidenceIds:['S999']},
  {...candidates[1],evidenceIds:[]},
  {...candidates[1],evidenceIds:['S1','S1']},
  {...candidates[1],evidenceIds:['S1','S2','S3','S4','S5']},
  {...candidates[1],findings:candidates[1].findings.map((f,i)=>i===0?{...f,evidenceIds:[]}:f)},
  {...candidates[1],findings:candidates[1].findings.map((f,i)=>i===0?{...f,status:'uncertain'}:f)},
  {...candidates[1],mark:99}
 ]){
  const checked=inspectReferencedBatch(payload,{results:[candidates[0],invalid,candidates[2]]},packet);
  assert.equal(checked.accepted.length,2);assert.equal(checked.withheld.length,1);
  assert.equal(checked.withheld[0].reviewId,invalid.reviewId);
 }
 const duplicates=inspectReferencedBatch(payload,{results:[candidates[0],candidates[0],candidates[2]]},packet);
 assert.equal(duplicates.accepted.length,1);
 assert.equal(duplicates.withheld[0].reason,'duplicate_result_identity');
});
test('zero marks require no positive findings and may reference a misconception',()=>{
 const input=payload[2],r={reviewId:input.reviewId,level:0,mark:0,evidenceIds:['S1'],rationale:'Synthetic zero-credit contract fixture only.',improvement:'Synthetic improvement contract fixture only.',findings:input.question.criteria.map(c=>({id:c.id,status:'not_demonstrated',reason:'Synthetic structural fixture only',evidenceIds:[]}))};
 assert.equal(inspectReferencedBatch([input],{results:[r]},packet).accepted.length,1);
 r.findings[0].status='partial';r.findings[0].evidenceIds=['S1'];
 assert.equal(inspectReferencedBatch([input],{results:[r]},packet).withheld.length,1);
});

test('single-answer diagnostic is limited to eight fresh requests, with stable controls and disputed cases',()=>{
 const single=trialPlan(packet,'single'),full=trialPlan(packet,'full');
 assert.deepEqual(single.ids,['R02','R03','R04','R08']);assert.equal(single.batchSize,1);
 assert.equal(full.ids.length,12);assert.equal(full.batchSize,3);
 for(const plan of [single,full]){
  assert.equal(2*Math.ceil(plan.ids.length/plan.batchSize),8);
  for(let offset=0;offset<plan.ids.length;offset+=plan.batchSize)assert.equal(makePayload(packet,plan.ids.slice(offset,offset+plan.batchSize)).length,plan.batchSize);
 }
 assert.throws(()=>trialPlan(packet,'arbitrary'));
});
