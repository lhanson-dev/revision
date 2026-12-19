// Original synthetic engineering fixtures only. Never a real learner marker.
// Exact answer matching prevents arbitrary learner text from being scored by a fake provider.
const fixtures=[
  {
    "questionId": "BUS-LF05-02-16",
    "answer": "Democratic leadership involves employees contributing to decisions rather than the director deciding alone. The increase in labour turnover from 12% to 21% after centralised shifts suggests that the new arrangements may not meet staff needs. Consultation with workers at both sites could identify shift clashes and local bottlenecks; greater control could improve retention, reducing recruitment and induction disruption and helping reduce late orders. The change in turnover alone does not establish the cause, however. Discussion could also delay a response to an urgent customer order, and agreement between sites is not guaranteed. I would introduce scheduled consultation for shift patterns, with local managers proposing workable rosters, while keeping urgent operational decisions with named managers. Compare turnover and the percentage of late orders before and after the trial, allowing for changes in demand. The staffing problem is persistent enough to justify participation, but giving everyone a vote on every emergency would risk the speed that the director values.",
    "mark": 14,
    "level": 4
  },
  {
    "questionId": "BUS-LF05-03-25",
    "answer": "Accurate market research may identify a gap in the market, so the firm can design an appropriate product and avoid wasted development spending. The reliability of research matters because asking friends instead of a representative sample may make demand appear greater than it is. The marketing mix determines whether the product reaches customers at a suitable price and is promoted effectively. A well-researched product might fail if distribution is poor; equally a strong mix cannot create a need that is not there. The importance depends on whether the firm is entering a familiar market. Research and the mix need to be consistent, so I would start with research but not assume more research always improves the launch.",
    "mark": 14,
    "level": 3
  }
];
export const matchesSyntheticAnswer=(questionId,answer)=>fixtures.some(f=>f.questionId===questionId&&f.answer===answer);
export const syntheticMarker={async assess(payload){
 const f=fixtures.find(f=>f.questionId===payload.question.id&&f.answer===payload.answer);
 if(!f)throw Error('Unapproved synthetic fixture');
 return {status:'completed',requestId:crypto.randomUUID(),modelVersion:'synthetic-engineering-fixture-v1',
 candidate:{reviewId:payload.reviewId,mark:f.mark,level:f.level,evidenceIds:['S1'],
 rationale:'Synthetic engineering result: this tests delivery of a saved mark, not educational accuracy.',
 improvement:'Synthetic engineering result: this tests the presentation of an improvement action.',
 findings:payload.question.criteria.map(c=>({id:c.id,status:'partial',reason:'Synthetic transport control only.',evidenceIds:['S1']}))}};
}};

 // One separate exact synthetic improvement; never accepted as a first answer.
 export const improvementSuffix = " A trial should compare the two sites using the same demand period, so a fall in late orders is less likely to reflect seasonal demand rather than changed leadership.";
 export function matchesSyntheticImprovement(questionId,first,improved){
  return questionId==='BUS-LF05-02-16' && matchesSyntheticAnswer(questionId,first) && improved===first+improvementSuffix;
 }
 export function createSyntheticImprovementMarker(first){
  return {async assess(payload){
   if(!matchesSyntheticImprovement(payload.question.id,first,payload.answer))throw Error('Unapproved improvement fixture');
   return {status:'completed',requestId:crypto.randomUUID(),modelVersion:'synthetic-engineering-fixture-v1',
    candidate:{reviewId:payload.reviewId,mark:15,level:4,evidenceIds:['S1'],
    rationale:'Synthetic improvement result: a separate assisted response was assessed.',
    improvement:'Synthetic fixture: practise a different question independently next.',
    findings:payload.question.criteria.map(c=>({id:c.id,status:'partial',reason:'Synthetic transport control only.',evidenceIds:['S1']}))}};
  }};
 }
