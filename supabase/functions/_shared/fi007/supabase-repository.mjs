// Server-only Supabase adapter. User-scoped reads retain the existing LF-05 RLS;
// only the authenticated server invokes service-role RPCs. Never import in the browser.
export function createFi007Repository(userClient,serviceClient,actorId) {
 const rpc=async(name,args)=>{
  const {data,error}=await serviceClient.rpc(name,args);
  if(error)throw Error('Protected marking storage unavailable');
  return data;
 };
 const one=async(query)=>{
  const {data,error}=await query.maybeSingle();
  if(error)throw Error('Protected answer unavailable');
  return data;
 };
 const owns=b=>b?.userId===actorId;
 return {
  async isSyntheticMember(id){return id===actorId&&(await rpc('fi007_synthetic_member',{p_user_id:id}))===true;},
  async loadQuestion(id){return one(userClient.from('lf05_written_questions').select('id,course_id,paper_number,topic_id,question_prompt,stimulus,marks_style,content_fingerprint,original_training_only,status').eq('id',id));},
  async loadAttempt(b){
   if(!owns(b))return null;
   return one(userClient.from('lf05_written_attempts').select('user_id,course_id,question_id,attempt_id,revision,phase,draft_text,first_answer_text,content_fingerprint,submitted_at,expires_at')
    .eq('user_id',actorId).eq('course_id',b.courseId).eq('question_id',b.questionId).eq('attempt_id',b.attemptId));
  },
  async read(b){if(!owns(b))return {status:'unavailable'};return rpc('fi007_read_first_answer',{p_binding:b});},
  async claim(_key,b){if(!owns(b))return {status:'denied'};return rpc('fi007_claim_first_answer',{p_binding:b});},
  async complete(_key,lease,result,b){if(!owns(b))return false;return (await rpc('fi007_complete_first_answer',{p_binding:b,p_lease:lease,p_result:result}))===true;}
 };
}
