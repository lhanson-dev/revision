import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "npm:@supabase/supabase-js@2.111.0"
import { markFirstAnswer, eligiblePack } from "../_shared/fi007/mark-first-answer.mjs"
import { createFi007Repository } from "../_shared/fi007/supabase-repository.mjs"
import { matchesSyntheticAnswer, syntheticMarker } from "../_shared/fi007/synthetic-marker.mjs"
import { learnerResult } from "../_shared/fi007/learner-result.mjs"
import { markImprovement } from "../_shared/fi007/mark-improvement.mjs"
import { createOpenAiSyntheticMarker } from "../_shared/fi007/openai-synthetic-marker.mjs"

const headers={
 "Access-Control-Allow-Origin":"*",
 "Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type",
 "Access-Control-Allow-Methods":"POST, OPTIONS",
 "Cache-Control":"no-store",
 "Content-Type":"application/json",
}
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers})
const unavailable=()=>reply({status:"unavailable"})
const ids=new Set(["BUS-LF05-02-16","BUS-LF05-03-25"])
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers})
 if(req.method!=="POST")return reply({status:"unavailable"},405)
 // Hard boundary: hosted projects and missing flags always fail closed. No provider key or real marking adapter.
 const url=Deno.env.get("SUPABASE_URL")??""
 try{
  const u=new URL(url)
  if(Deno.env.get("REVISION_FI007_SYNTHETIC")!=="1"||u.protocol!=="http:"||
     !["kong","supabase_kong_revision","localhost","127.0.0.1"].includes(u.hostname))return unavailable()
 }catch{return unavailable()}
 const provider=Deno.env.get("REVISION_FI007_SYNTHETIC_PROVIDER")??"fixture"
 if(!["fixture","openai"].includes(provider))return unavailable()
 // An explicit local operator flag and separate server-side secret are required;
 // normal CI and hosted deployments have neither. Never fall back to a fake mark.
 const providerKey=provider==="openai"?Deno.env.get("FI007_OPENAI_API_KEY"):undefined
 if(provider==="openai"&&!providerKey)return unavailable()
 const authorization=req.headers.get("Authorization")
 const anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")
 if(!authorization?.startsWith("Bearer ")||!anon||!service)return reply({status:"unavailable"},401)
 try{
  // Never accept caller-supplied actor identity or answer. Auth server verifies JWT; user client retains RLS.
  const auth={persistSession:false,autoRefreshToken:false}
  const userClient=createClient(url,anon,{global:{headers:{Authorization:authorization}},auth})
  const {data,error}=await userClient.auth.getUser(authorization.slice(7))
  const user=data.user
  if(error||!user||user.is_anonymous!==false||!user.email?.endsWith("@revision.invalid"))return unavailable()
  const serviceClient=createClient(url,service,{auth})
  const store=createFi007Repository(userClient,serviceClient,user.id)
  if(!await store.isSyntheticMember(user.id))return unavailable()
  const raw=await req.text()
  if(raw.length>34000)return unavailable()
  const body=JSON.parse(raw)
  const improve=body?.action==="improvement_mark"
  if(!body||Object.keys(body).sort().join(",")!==(improve?"action,answer,attemptId,contentFingerprint,questionId,revision":"action,attemptId,contentFingerprint,questionId,revision")||
     (improve&&(typeof body.answer!=="string"||body.answer.length>30000))||
     !["status","mark","improvement_status","improvement_mark"].includes(body.action)||typeof body.questionId!=="string"||!ids.has(body.questionId)||
     typeof body.attemptId!=="string"||!uuid.test(body.attemptId)||
     typeof body.contentFingerprint!=="string"||!/^[a-f0-9]{64}$/.test(body.contentFingerprint)||
     !Number.isInteger(body.revision)||body.revision<2||body.revision>2147483647)return unavailable()
  const {action,answer,...input}=body
  const pack=await eligiblePack(await store.loadQuestion(input.questionId))
  if(!pack)return unavailable()
  const bindingBase={userId:user.id,courseId:pack.courseId,questionId:pack.id,attemptId:input.attemptId}
  const row=await store.loadAttempt(bindingBase)
  if(!row||row.phase!=="submitted"||row.revision!==input.revision||row.content_fingerprint!==input.contentFingerprint||
     Date.parse(row.expires_at)<=Date.now()||!matchesSyntheticAnswer(pack.id,row.first_answer_text))return unavailable()
  const binding={...bindingBase,revision:input.revision,contentFingerprint:input.contentFingerprint,
   packVersion:pack.version,method:"fi007-holistic-pilot-v1",expiresAt:row.expires_at}
  if(action==="status")return reply(learnerResult(await store.read(binding),pack.maxMark,provider))
  if(action==="improvement_status"||action==="improvement_mark"){
   if(pack.id!=="BUS-LF05-02-16"||(provider==="openai"&&Deno.env.get("REVISION_FI007_SYNTHETIC_IMPROVEMENT")!=="1"))return unavailable()
   const invoke=async(p_action:string,p_answer:string|null=null,p_lease:string|null=null,p_result:unknown=null)=>{
    const {data,error}=await serviceClient.rpc("fi007_improvement",{p_binding:{...binding,provider},p_action,p_answer,p_lease,p_result})
    if(error)throw Error("Improvement unavailable")
    return data
   }
   const state=action==="improvement_status"?await invoke("read"):await markImprovement({pack,first:row.first_answer_text,answer,store:invoke,...(provider==="openai"?{marker:createOpenAiSyntheticMarker({apiKey:providerKey,improvementFirst:row.first_answer_text})}:{})})
   if(state?.status==="ready")return reply({status:"ready"})
   if(state?.status==="processing"&&typeof state.answer==="string")return reply({status:"processing",answer:state.answer})
   if(state?.status==="saved"&&typeof state.answer==="string"){
    const result=learnerResult(state.result,pack.maxMark,provider)
    if(result.status==="marked"||result.status==="review_required")return reply({status:"saved",answer:state.answer,result,assisted:true})
   }
   return unavailable()
  }
  const result=await markFirstAnswer({mode:"synthetic",actor:{userId:user.id,permanent:true,synthetic:true},input,
    store,marker:provider==="openai"?createOpenAiSyntheticMarker({apiKey:providerKey}):syntheticMarker})
  return reply(learnerResult(result,pack.maxMark,provider))
 }catch{return unavailable()}
})
