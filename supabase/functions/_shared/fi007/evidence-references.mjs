// Research only; original answer is authoritative. No generated quotation can be used as evidence.
export function evidenceSpans(answer){
 if(typeof answer!=="string"||!answer.trim()||answer.length>30000)throw Error("invalid evidence source");
 const spans=[];const segmenter=new Intl.Segmenter("en-GB",{granularity:"sentence"});
 for(const part of segmenter.segment(answer)){
  const raw=part.segment, trimmed=raw.trim();if(!trimmed)continue;
  const start=part.index+raw.indexOf(trimmed),end=start+trimmed.length;
  spans.push({id:"S"+(spans.length+1),start,end,text:answer.slice(start,end)});
 }
 if(!spans.length||spans.length>500)throw Error("unsupported evidence span count");
 return spans;
}
export function resolveReferences(answer,ids,{required=false,max=4}={}){
 if(!Array.isArray(ids)||ids.length>max||(required&&!ids.length)||new Set(ids).size!==ids.length)throw Error("invalid evidence references");
 const spans=evidenceSpans(answer);
 return ids.map(id=>{const span=spans.find(s=>s.id===id);if(!span)throw Error("unknown evidence reference");return span.text;});
}
export function resolveCandidate(answer,candidate){
 if(!candidate||!Array.isArray(candidate.findings))throw Error("missing findings");
 const quotes=resolveReferences(answer,candidate.evidenceIds,{required:true,max:4});
 const findings=candidate.findings.map(f=>{
  if(!f)throw Error("invalid finding");
  const {evidenceIds,...rest}=f;
  return {...rest,quotes:resolveReferences(answer,evidenceIds,{required:f.status==="demonstrated"||f.status==="partial",max:4})};
 });
 const {evidenceIds,findings:unused,...rest}=candidate;
 // A separate list of verbatim excerpts, not a fabricated joined quotation.
 return {...rest,quote:quotes[0],evidenceQuotes:quotes,findings,evidenceReferences:{overall:evidenceIds,criteria:candidate.findings.map(f=>({id:f.id,ids:f.evidenceIds}))}};
}
