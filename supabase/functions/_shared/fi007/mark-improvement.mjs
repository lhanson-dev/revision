// Server-only. Reuse the exact first-answer assessment contract, with separate assisted lineage.
import {buildMarkRequest,validatePass,decideMark} from './mark-first-answer.mjs';
import {matchesSyntheticImprovement,createSyntheticImprovementMarker} from './synthetic-marker.mjs';
const unavailable=()=>({status:'unavailable'});
export async function markImprovement({pack,first,answer,store,marker=createSyntheticImprovementMarker(first),newId=()=>crypto.randomUUID()}){
 if(!matchesSyntheticImprovement(pack?.id,first,answer))return unavailable();
 try{
  const claim=await store('claim',answer);
  if(claim?.status!=='acquired')return claim??unavailable();
  const ids=[newId(),newId()];
  let result;
  try{
   if(ids[0]===ids[1])throw Error('Duplicate identity');
   const a=await marker.assess(buildMarkRequest(pack,answer,ids[0]),'primary');
   if(!validatePass(pack,answer,ids[0],a))throw Error('Invalid first pass');
   const current=await store('read');
   if(current?.status!=='processing'||current.answer!==answer)return unavailable();
   const b=await marker.assess(buildMarkRequest(pack,answer,ids[1]),'challenge');
   result=decideMark(pack,answer,ids,[a,b]);
  }catch{result={status:'review_required',reason:'assessment_unavailable',mark:null};}
  return await store('complete',null,claim.lease,result)??unavailable();
 }catch{return unavailable();}
}
