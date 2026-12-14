// Research only: holistic marking must not sum AO points or award marks from lexical hits.
// Exact quotes and structurally consistent findings do not prove their semantic relevance.
export function checkCandidate(pack,answer,result){
 const hold=reason=>({status:"review_required",mark:null,level:null,reason});
 if(!pack||!Array.isArray(pack.candidateBands)||typeof answer!=="string"||answer.length>30000||!answer.trim())return hold("invalid or missing assessment input");
 if(!result||result.questionId!==pack.id||!Number.isInteger(result.level)||!Number.isInteger(result.mark))return hold("missing or mismatched semantic assessment");
 const band=pack.candidateBands[result.level];if(!band||result.mark<band[0]||result.mark>band[1])return hold("mark outside approved candidate band");
 if(typeof result.rationale!=="string"||result.rationale.trim().length<20||typeof result.improvement!=="string"||result.improvement.trim().length<15)return hold("incomplete feedback");
 if(!Array.isArray(result.findings)||result.findings.length!==pack.criteria.length)return hold("missing criterion findings");
 const seen=new Set();
 for(const f of result.findings){
  if(!f||!pack.criteria.some(c=>c.id===f.id)||seen.has(f.id)||!["demonstrated","partial","not_demonstrated","uncertain"].includes(f.status))return hold("invalid criterion identity or state");
  seen.add(f.id);
  if(typeof f.reason!=="string"||!f.reason.trim()||!Array.isArray(f.quotes)||f.quotes.length>4)return hold("invalid criterion evidence");
  if((f.status==="demonstrated"||f.status==="partial")&&!f.quotes.length)return hold("positive judgement lacks supporting words");
  if(f.quotes.some(q=>typeof q!=="string"||!q.trim()||!answer.includes(q)))return hold("fabricated quotation");
  if(f.status==="uncertain")return hold("semantic uncertainty requires review");
 }
 if(result.mark>0&&!result.findings.some(f=>["demonstrated","partial"].includes(f.status)))return hold("positive mark without positive findings");
 if(result.mark===0&&result.findings.some(f=>["demonstrated","partial"].includes(f.status)))return hold("zero contradicts positive findings");
 return {status:"structurally_accepted_candidate",mark:result.mark,level:result.level,reason:"Best-fit candidate mark checked against fixed scale; semantic quality still unvalidated",evidenceUse:"research_only"};
}
export function lexicalSignals(answer,terms){const words=String(answer).toLowerCase();return terms.filter(t=>words.includes(t.toLowerCase()));}
export function classifyProviderError(status,payload,retryAfter){
 const safe=v=>typeof v==="string"&&/^[a-zA-Z0-9_.-]{1,64}$/.test(v)?v:null;
 const code=safe(payload?.error?.code),type=safe(payload?.error?.type);
 const quota=["insufficient_quota","billing_hard_limit_reached","quota_exceeded"];
 const hardQuota=quota.includes(code)||quota.includes(type);
 const transient=status===429&&!hardQuota&&["rate_limit_exceeded","requests","tokens"].some(v=>v===code||v===type);
 const seconds=typeof retryAfter==="string"&&/^\d{1,3}$/.test(retryAfter)?Math.min(120,Math.max(1,Number(retryAfter))):null;
 return {status,code,type,hardQuota,transient,retryAfterSeconds:seconds};
}
