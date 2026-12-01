import { isOpenAiMarkingModel } from './openai-synthetic-marker.mjs';
// Minimal public projection; never serialize internal request IDs, source excerpts or provider errors.
export function learnerResult(result,maxMark,provider='fixture'){
 if(result?.status==='ready'||result?.status==='processing'||result?.status==='review_required')return {status:result.status};
 if(result?.status!=='marked'||!Number.isInteger(result.mark)||result.mark<0||result.mark>maxMark||result.maxMark!==maxMark||
    typeof result.rationale!=='string'||!result.rationale.trim()||result.rationale.length>4000||
    typeof result.improvement!=='string'||!result.improvement.trim()||result.improvement.length>2000||
    (provider==='fixture'?result.modelVersion!=='synthetic-engineering-fixture-v1':provider==='openai'?!isOpenAiMarkingModel(result.modelVersion):true))return {status:'unavailable'};
 return {status:'marked',mark:result.mark,maxMark,feedback:result.rationale,improvement:result.improvement,synthetic:true};
}
