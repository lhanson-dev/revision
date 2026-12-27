// Server-only FI-007 implementation. No browser rubric, no production activation or direct provider calls.
// The host must supply an authenticated synthetic identity and an atomic protected repository.
// This file is intentionally independent of credentials and the transport.
import { evidenceSpans, resolveCandidate } from './evidence-references.mjs';
import { checkCandidate } from './hybrid-contract.mjs';
import { packs } from './business-packs.mjs';

export const METHOD = 'fi007-holistic-pilot-v1';
const hex = /^[0-9a-f]{64}$/;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const bounded = (s,n) => typeof s==='string' && s.trim().length>0 && s.length<=n;
const unavailable = () => ({status:'unavailable'});
const hold = reason => ({status:'review_required',reason,mark:null});

// PostgreSQL jsonb::text formats arrays with comma-space separators.
// LF-05 fingerprint excludes title and includes the guide, as in the source migration.
export async function questionFingerprint(pack) {
 const canonicalGuide='['+pack.guide.map(s=>JSON.stringify(s)).join(', ')+']';
 const bytes=new TextEncoder().encode([pack.id,pack.prompt,pack.context??'',canonicalGuide].join(String.fromCharCode(31)));
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
}
export async function eligiblePack(question) {
 const pack=packs.find(p=>p.id===question?.id);
 if(!pack || question.status!=='published' || question.original_training_only!==true ||
    question.course_id!==pack.courseId || question.paper_number!==pack.paper ||
    question.topic_id!==pack.topicId || question.question_prompt!==pack.prompt ||
    question.stimulus!==pack.context || question.marks_style!==pack.maxMark ||
    question.content_fingerprint!==await questionFingerprint(pack)) return null;
 return pack;
}
function exactAttempt(row,actor,input,pack,now) {
 return row?.user_id===actor.userId && row.course_id===pack.courseId && row.question_id===pack.id &&
  row.attempt_id===input.attemptId && row.content_fingerprint===input.contentFingerprint &&
  row.revision===input.revision && row.phase==='submitted' && row.draft_text==='' &&
  bounded(row.first_answer_text,30000) && row.first_answer_text.trim().length>=100 &&
  Number.isFinite(Date.parse(row.submitted_at)) && Date.parse(row.submitted_at)<=now &&
  Date.parse(row.expires_at)>now;
}
function validInput(input) {
 return input && Object.keys(input).sort().join(',')==='attemptId,contentFingerprint,questionId,revision' &&
  typeof input.attemptId==='string' && uuid.test(input.attemptId) && typeof input.questionId==='string' && typeof input.contentFingerprint==='string' && hex.test(input.contentFingerprint) &&
  Number.isInteger(input.revision) && input.revision>1 && input.revision<=2147483647;
}
export function buildMarkRequest(pack,answer,reviewId) {
 return {reviewId,question:{id:pack.id,prompt:pack.prompt,context:pack.context,maxMark:pack.maxMark,
  levels:pack.candidateBands.map(([minMark,maxMark],level)=>({level,minMark,maxMark,descriptor:pack.candidateBandSignals[level]})),
  assessmentEmphasis:pack.candidateAoWeights,criteria:pack.criteria,misconceptions:pack.misconceptions,
  alternatives:pack.validAlternatives},answer,evidenceSpans:evidenceSpans(answer).map(({id,text})=>({id,text}))};
}
export function validatePass(pack,answer,reviewId,pass) {
 if(!pass || !bounded(pass.requestId,200)||!bounded(pass.modelVersion,200)||pass.status!=='completed') return null;
 const c=pass.candidate;
 if(!c || c.reviewId!==reviewId || !bounded(c.rationale,4000)||!bounded(c.improvement,2000)||
    !Array.isArray(c.findings)||c.findings.some(f=>!f||!bounded(f.reason,2000))) return null;
 try {
  const resolved=resolveCandidate(answer,c);
  if(checkCandidate(pack,answer,{...resolved,questionId:pack.id}).status!=='structurally_accepted_candidate')return null;
  return {mark:resolved.mark,level:resolved.level,rationale:resolved.rationale,improvement:resolved.improvement,
   criteria:resolved.findings.map(f=>({id:f.id,status:f.status,reason:f.reason})),
   requestId:pass.requestId,modelVersion:pass.modelVersion};
 }catch{return null;}
}
export function decideMark(pack,answer,reviewIds,passes) {
 if(!Array.isArray(passes)||passes.length!==2||!Array.isArray(reviewIds)||reviewIds.length!==2||reviewIds[0]===reviewIds[1])return hold('incomplete_assessment');
 const a=validatePass(pack,answer,reviewIds[0],passes[0]),b=validatePass(pack,answer,reviewIds[1],passes[1]);
 if(!a||!b||a.requestId===b.requestId||a.modelVersion!==b.modelVersion)return hold('integrity_check');
 if(a.level!==b.level||Math.abs(a.mark-b.mark)>1)return hold('marking_disagreement');
 // Criterion disagreements never become individual skill evidence. These checks are structural, not semantic calibration.
 const disputedCriteria=a.criteria.filter(f=>b.criteria.find(g=>g.id===f.id)?.status!==f.status).map(f=>f.id);
 return {status:'marked',mark:a.mark,maxMark:pack.maxMark,level:a.level,
  corroboration:[Math.min(a.mark,b.mark),Math.max(a.mark,b.mark)],rationale:a.rationale,improvement:a.improvement,
  disputedCriteria,modelVersion:a.modelVersion,requestIds:[a.requestId,b.requestId],method:METHOD,
  calibration:'private_uncalibrated',packVersion:pack.version};
}

// Repository contract:
// isSyntheticMember(userId): server-owned, live, revocable synthetic membership only.
// loadQuestion(id), loadAttempt(owner identity, exact attempt): protected reads.
// claim(key, binding): atomically creates/replays one job; returns acquired | pending | terminal.
// complete(key, lease, result, binding): atomic conditional terminal write only if membership,
// exact source and submitted attempt still valid; false on expiry, deletion, revocation or stale lease.
// No automatic retry after an uncertain provider request. The repository must never retain raw answer text.
export async function markFirstAnswer({mode,actor,input,store,marker,now=()=>Date.now(),newId=()=>crypto.randomUUID()}) {
 if(mode!=='synthetic' || !actor || actor.permanent!==true || actor.synthetic!==true ||
    typeof actor.userId!=='string' || !uuid.test(actor.userId) || !validInput(input))return unavailable();
 try{
  if(!await store.isSyntheticMember(actor.userId))return unavailable();
  const question=await store.loadQuestion(input.questionId),pack=await eligiblePack(question);
  if(!pack||question.content_fingerprint!==input.contentFingerprint)return unavailable();
  const row=await store.loadAttempt({userId:actor.userId,courseId:pack.courseId,questionId:pack.id,attemptId:input.attemptId});
  if(!exactAttempt(row,actor,input,pack,now()))return unavailable();
  const binding={userId:actor.userId,courseId:pack.courseId,questionId:pack.id,attemptId:input.attemptId,
   revision:input.revision,contentFingerprint:input.contentFingerprint,packVersion:pack.version,expiresAt:row.expires_at,method:METHOD};
  const key=[binding.userId,binding.courseId,binding.questionId,binding.attemptId,binding.revision,binding.contentFingerprint,binding.packVersion,METHOD].join(':');
  const claim=await store.claim(key,binding);
  if(claim?.status==='terminal')return await store.isSyntheticMember(actor.userId)?claim.result:unavailable();
  if(claim?.status==='pending')return {status:'processing'};
  if(claim?.status!=='acquired'||!bounded(claim.lease,200))return unavailable();
  let result;
  try{
   const ids=[newId(),newId()];
   if(ids[0]===ids[1])throw Error('duplicate identity');
   if(!await store.isSyntheticMember(actor.userId))return unavailable();
   const first=await marker.assess(buildMarkRequest(pack,row.first_answer_text,ids[0]),'primary');
   if(!validatePass(pack,row.first_answer_text,ids[0],first))throw Error('invalid first assessment');
   if(!await store.isSyntheticMember(actor.userId))return unavailable();
   const current=await store.loadAttempt({userId:actor.userId,courseId:pack.courseId,questionId:pack.id,attemptId:input.attemptId});
   if(!exactAttempt(current,actor,input,pack,now())||current.first_answer_text!==row.first_answer_text)return unavailable();
   const second=await marker.assess(buildMarkRequest(pack,row.first_answer_text,ids[1]),'challenge');
   result=decideMark(pack,row.first_answer_text,ids,[first,second]);
  }catch{result=hold('assessment_unavailable');}
  // Never expose a result unless a protected, conditional write was confirmed.
  if(!await store.complete(key,claim.lease,result,binding))return unavailable();
  return result;
 }catch{return unavailable();}
}
