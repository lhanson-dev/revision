import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makePayload,verify,agreement,inspectBasic,inspectBatch,explicitBands} from './run-business-comparison.mjs';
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
