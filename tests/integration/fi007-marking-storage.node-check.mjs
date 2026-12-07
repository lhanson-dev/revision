// Runs only against the disposable CI Supabase stack; no provider key or real learner data.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'node:fs';
import { createFi007Repository } from '../../supabase/functions/_shared/fi007/supabase-repository.mjs';
import { markFirstAnswer,questionFingerprint,METHOD } from '../../supabase/functions/_shared/fi007/mark-first-answer.mjs';
import { markImprovement } from '../../supabase/functions/_shared/fi007/mark-improvement.mjs';
import { syntheticMarker, improvementSuffix, createSyntheticImprovementMarker } from '../../supabase/functions/_shared/fi007/synthetic-marker.mjs';
import { packs } from '../../supabase/functions/_shared/fi007/business-packs.mjs';

const url=process.env.SUPABASE_URL,anon=process.env.SUPABASE_ANON_KEY,service=process.env.SUPABASE_SERVICE_ROLE_KEY;
if(url!=='http://127.0.0.1:54321'||process.env.REVISION_SUPABASE_INTEGRATION!=='1'||!anon||!service)throw Error('Only isolated local CI may run this integration test');
const auth={persistSession:false,autoRefreshToken:false,detectSessionInUrl:false};
const admin=createClient(url,service,{auth});
const packet=JSON.parse(readFileSync(new URL('../../research/fi007-marking/2026-11-25-business-review-packet.json',import.meta.url),'utf8'));
const psql=sql=>execFileSync('psql',['-X','-v','ON_ERROR_STOP=1','-qAt','-c',sql],{
 env:{...process.env,PGHOST:'127.0.0.1',PGPORT:'54322',PGDATABASE:'postgres',PGUSER:'postgres',PGPASSWORD:'postgres',PGSSLMODE:'disable'},encoding:'utf8'
}).trim();
const check=({data,error})=>{assert.equal(error,null,error?.message);return data;};
const users=[];
async function user(label){
 const email='fi007-'+label+'-'+crypto.randomUUID()+'@revision.invalid',password='Revision-'+crypto.randomUUID()+'-A1!';
 const u=check(await admin.auth.admin.createUser({email,password,email_confirm:true})).user;
 users.push(u.id);
 assert.match(u.id,/^[0-9a-f-]{36}$/);
 const client=createClient(url,anon,{auth});
 check(await client.auth.signInWithPassword({email,password}));
 return {id:u.id,client,actor:{userId:u.id,permanent:true,synthetic:true}};
}
async function submit(u,pack,answer){
 const q=check(await u.client.from('lf05_written_questions').select('*').eq('id',pack.id).single());
 assert.equal(q.content_fingerprint,await questionFingerprint(pack),'Postgres fingerprint must equal server pack fingerprint');
 const attemptId=crypto.randomUUID(),keys={user_id:u.id,course_id:pack.courseId,question_id:pack.id,attempt_id:attemptId};
 check(await u.client.from('lf05_written_attempts').insert({...keys,content_fingerprint:q.content_fingerprint}));
 check(await u.client.from('lf05_written_attempts').update({revision:2,draft_text:answer}).match(keys).select('revision').single());
 const row=check(await u.client.from('lf05_written_attempts').update({revision:3,phase:'submitted',draft_text:'',first_answer_text:answer}).match(keys).select('*').single());
 const input={attemptId,questionId:pack.id,contentFingerprint:q.content_fingerprint,revision:3};
 const binding={userId:u.id,courseId:pack.courseId,questionId:pack.id,attemptId,revision:3,contentFingerprint:q.content_fingerprint,packVersion:pack.version,method:METHOD,expiresAt:row.expires_at};
 return {input,binding,keys};
}
test('actual Supabase RPC atomic claim, owner scope, reload, stale lease and scrub',async()=>{
 try{
  assert.equal(psql('select count(*) from fi007_private.synthetic_members'),'0');
  const a=await user('owner'),b=await user('outsider');
  const store=createFi007Repository(a.client,admin,a.id),outsider=createFi007Repository(b.client,admin,b.id);
  const pack=packs.find(p=>p.id==='BUS-LF05-02-16'),answer=packet.cases.find(c=>c.reviewId==='R02').response;
  for(const p of packs){const q=check(await a.client.from('lf05_written_questions').select('content_fingerprint').eq('id',p.id).single());assert.equal(q.content_fingerprint,await questionFingerprint(p));}
  const {input,binding,keys}=await submit(a,pack,answer);
  let calls=0;
  const marker={async assess(payload){
    calls++;assert.equal(payload.answer,answer);
    return {status:'completed',requestId:crypto.randomUUID(),modelVersion:'synthetic-integration-fixture',candidate:{reviewId:payload.reviewId,mark:14,level:4,evidenceIds:['S1'],rationale:'Synthetic integration check of a supported explanation.',improvement:'Synthetic fixture for a more developed judgement.',findings:pack.criteria.map(c=>({id:c.id,status:'partial',reason:'Synthetic contract only',evidenceIds:['S1']}))}};
  }};
  const mark=(opts={})=>markFirstAnswer({mode:'synthetic',actor:a.actor,input,store,marker,...opts});
  assert.deepEqual(await mark(),{status:'unavailable'});assert.equal(calls,0);
  // Membership may only be created by privileged local SQL; never seed real accounts.
  psql("insert into fi007_private.synthetic_members(user_id,expires_at) values ('"+a.id+"',now()+interval '1 hour')");
  assert.equal(await store.isSyntheticMember(a.id),true);
  assert.deepEqual(await store.read(binding),{status:'ready'});
  assert.equal(psql("select count(*) from fi007_private.first_answer_jobs where user_id='"+a.id+"'"),'0');
  assert.equal(await outsider.isSyntheticMember(b.id),false);
  assert.deepEqual(await mark({actor:b.actor,store:outsider}),{status:'unavailable'});
  assert.equal(await outsider.loadAttempt(binding),null);
  for(const client of [a.client,b.client,createClient(url,anon,{auth})]){
    assert.ok((await client.rpc('fi007_read_first_answer',{p_binding:binding})).error,'No browser may directly read protected jobs');
    assert.ok((await client.rpc('fi007_claim_first_answer',{p_binding:binding})).error,'No browser may claim jobs');
    assert.ok((await client.rpc('fi007_complete_first_answer',{p_binding:binding,p_lease:crypto.randomUUID(),p_result:{status:'marked',mark:16}})).error,'No browser may write marks');
    assert.ok((await client.rpc('fi007_synthetic_member',{p_user_id:a.id})).error,'No browser may probe membership');
  }
  const simultaneous=await Promise.all([mark(),mark()]);
  assert.ok(simultaneous.some(x=>x.status==='marked'));assert.ok(simultaneous.every(x=>['marked','processing'].includes(x.status)));
  assert.equal(calls,2,'Exactly two assessments despite two requests');
  const recovered=await mark({store:createFi007Repository(a.client,admin,a.id)});
  assert.deepEqual(await store.read(binding),recovered);
  assert.equal(recovered.status,'marked');assert.equal(recovered.mark,14);assert.equal(calls,2);
  assert.equal(psql("select count(*) from fi007_private.first_answer_jobs where user_id='"+a.id+"'"),'1');
  assert.equal(await store.complete('ignored',crypto.randomUUID(),recovered,binding),false);
  psql("update fi007_private.synthetic_members set expires_at=now()-interval '1 second' where user_id='"+a.id+"'");
  assert.deepEqual(await mark(),{status:'unavailable'});assert.equal(calls,2);
  psql("update fi007_private.synthetic_members set expires_at=now()+interval '1 hour' where user_id='"+a.id+"'");
  // Lost worker must never silently repeat provider calls.
  const other=await submit(a,pack,answer);
  const claim=await store.claim('ignored',other.binding);assert.equal(claim.status,'acquired');
  psql("update fi007_private.first_answer_jobs set lease_until=now()-interval '1 second' where attempt_id='"+other.input.attemptId+"'");
  assert.deepEqual(await store.read(other.binding),{status:'review_required'});
  assert.equal(psql("select count(*) from fi007_private.first_answer_jobs where attempt_id='"+other.input.attemptId+"' and result is null"),'1','Read-only recovery must not mutate an abandoned job');
  const expired=await mark({input:other.input});
  assert.deepEqual(expired,{status:'review_required',reason:'assessment_unavailable',mark:null});
  assert.equal(calls,2);assert.equal(await store.complete('ignored',claim.lease,recovered,other.binding),false);
  check(await a.client.from('lf05_written_attempts').update({revision:4,phase:'completed',first_answer_text:'',draft_text:''}).match(keys).select('phase').single());
  assert.equal(psql("select count(*) from fi007_private.first_answer_jobs where attempt_id='"+input.attemptId+"'"),'0','Completion removes feedback which may quote raw text');
  assert.deepEqual(await mark(),{status:'unavailable'});
  check(await a.client.from('lf05_written_attempts').delete().match(other.keys).select('attempt_id').single());
  assert.equal(psql("select count(*) from fi007_private.first_answer_jobs where user_id='"+a.id+"'"),'0','Deleting attempt cascades job removal');
 }finally{
  for(const id of users)check(await admin.auth.admin.deleteUser(id));
 }
});

test('assisted improvement RPC is service-only, separate, concurrent-safe and scrubbed with parent',async()=>{
 const start=users.length;
 try{
  const a=await user('improve-owner'),b=await user('improve-outsider');
  const store=createFi007Repository(a.client,admin,a.id);
  const pack=packs.find(p=>p.id==='BUS-LF05-02-16'),first=packet.cases.find(c=>c.reviewId==='R02').response,answer=first+improvementSuffix;
  const {input,binding,keys}=await submit(a,pack,first);
  const invoke=async(p_action,p_answer=null,p_lease=null,p_result=null)=>check(await admin.rpc('fi007_improvement',{p_binding:binding,p_action,p_answer,p_lease,p_result}));
  psql("insert into fi007_private.synthetic_members(user_id,expires_at) values ('"+a.id+"',now()+interval '1 hour')");
  assert.deepEqual(await invoke('read'),{status:'unavailable'},'Must have a marked parent');
  for(const client of [a.client,b.client,createClient(url,anon,{auth})]){
   for(const action of ['read','claim','complete'])assert.ok((await client.rpc('fi007_improvement',{p_binding:binding,p_action:action,p_answer:answer})).error);
  }
  const initial=await markFirstAnswer({mode:'synthetic',actor:a.actor,input,store,marker:syntheticMarker});
  assert.equal(initial.status,'marked');
  assert.deepEqual(await invoke('read'),{status:'ready'});
  assert.deepEqual(await invoke('claim','arbitrary'),{status:'unavailable'});
  let calls=0;
  const delegate=createSyntheticImprovementMarker(first),marker={async assess(payload,phase){calls++;return delegate.assess(payload,phase)}};
  const run=()=>markImprovement({pack,first,answer,store:invoke,marker});
  const concurrent=await Promise.all([run(),run()]);
  assert.ok(concurrent.some(x=>x.status==='saved'));
  assert.ok(concurrent.every(x=>['processing','saved'].includes(x.status)));
  assert.equal(calls,2);
  const saved=await invoke('read');
  assert.equal(saved.result.mark,15);assert.equal(saved.answer,answer);
  assert.deepEqual(await run(),saved);assert.equal(calls,2);
  assert.deepEqual(await store.read(binding),initial);
  const original=check(await a.client.from('lf05_written_attempts').select('first_answer_text,revision').match(keys).single());
  assert.deepEqual(original,{first_answer_text:first,revision:3});
  psql("update fi007_private.synthetic_members set expires_at=now()-interval '1 second' where user_id='"+a.id+"'");
  assert.deepEqual(await invoke('read'),{status:'unavailable'});
  assert.deepEqual(await run(),{status:'unavailable'});assert.equal(calls,2);
  psql("update fi007_private.synthetic_members set expires_at=now()+interval '1 hour' where user_id='"+a.id+"'");
  const other=await submit(a,pack,first);
  const otherInitial=await markFirstAnswer({mode:'synthetic',actor:a.actor,input:other.input,store,marker:syntheticMarker});
  assert.equal(otherInitial.status,'marked');
  const otherInvoke=async(p_action,p_answer=null,p_lease=null,p_result=null)=>check(await admin.rpc('fi007_improvement',{p_binding:other.binding,p_action,p_answer,p_lease,p_result}));
  const claim=await otherInvoke('claim',answer);assert.equal(claim.status,'acquired');
  psql("update fi007_private.improvement_jobs set lease_until=now()-interval '1 second' where lease='"+claim.lease+"'");
  assert.deepEqual(await otherInvoke('read'),{status:'saved',answer,result:{status:'review_required'}});
  assert.deepEqual(await otherInvoke('claim',answer),{status:'saved',answer,result:{status:'review_required'}});
  assert.deepEqual(await otherInvoke('complete',null,claim.lease,saved.result),{status:'unavailable'});
  check(await a.client.from('lf05_written_attempts').delete().match(other.keys).select('attempt_id').single());
  check(await a.client.from('lf05_written_attempts').update({revision:4,phase:'completed',first_answer_text:'',draft_text:''}).match(keys).select('phase').single());
  assert.equal(psql('select count(*) from fi007_private.improvement_jobs'),'0');
  assert.deepEqual(await invoke('read'),{status:'unavailable'});
 }finally{
  for(const id of users.splice(start))check(await admin.auth.admin.deleteUser(id));
 }
});
