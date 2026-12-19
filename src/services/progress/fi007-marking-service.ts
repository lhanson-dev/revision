import { z } from 'zod'
import type { Lf05Attempt, Lf05Context, Lf05Question } from './lf05-written-practice-service'

const unavailable = { status: 'unavailable' as const }
const responseSchema = z.discriminatedUnion('status', [
  z.object({ status: z.literal('unavailable') }).strict(),
  z.object({ status: z.literal('ready') }).strict(),
  z.object({ status: z.literal('processing') }).strict(),
  z.object({ status: z.literal('review_required') }).strict(),
  z.object({ status: z.literal('marked'), mark: z.number().int().nonnegative(),
    maxMark: z.number().int().positive(), feedback: z.string().min(1).max(4000),
    improvement: z.string().min(1).max(2000), synthetic: z.literal(true) }).strict(),
])
export type Fi007Result = z.infer<typeof responseSchema>

/** Isolated engineering build only. The protected server remains the actual authorization boundary. */
export function fi007SyntheticEnabled() {
  return import.meta.env.VITE_FI007_SYNTHETIC === '1' &&
    typeof window !== 'undefined' && ['127.0.0.1', 'localhost'].includes(window.location.hostname)
}
export function fi007QuestionSupported(question: Lf05Question) {
  return question.course_id === 'aqa:aqa-a-level:7132' &&
    ((question.id === 'BUS-LF05-02-16' && question.marks_style === 16) ||
      (question.id === 'BUS-LF05-03-25' && question.marks_style === 25))
}
export function parseFi007Result(value: unknown, maxMark: number): Fi007Result {
  const parsed = responseSchema.safeParse(value)
  if (!parsed.success) return unavailable
  if (parsed.data.status === 'marked' &&
      (parsed.data.maxMark !== maxMark || parsed.data.mark > maxMark)) return unavailable
  return parsed.data
}

export async function requestFi007Marking(ctx: Lf05Context, q: Lf05Question, a: Lf05Attempt,
  action: 'status' | 'mark'): Promise<Fi007Result> {
  if (!fi007SyntheticEnabled() || !fi007QuestionSupported(q) ||
    a.phase !== 'submitted' || a.user_id !== ctx.userId || a.course_id !== ctx.courseId ||
    q.course_id !== ctx.courseId || a.question_id !== q.id || a.content_fingerprint !== q.content_fingerprint ||
    !Number.isFinite(Date.parse(a.expires_at)) || Date.parse(a.expires_at) <= Date.now()) return unavailable
  try {
    // No original answer, user ID, rubric, or score is sent by the browser.
    const {data, error} = await ctx.client.functions.invoke('fi007-written-marking', {
      body: {action, questionId: q.id, attemptId: a.attempt_id,
        revision: a.revision, contentFingerprint: q.content_fingerprint},
    })
    if (error) return unavailable
    return parseFi007Result(data, q.marks_style)
  } catch {
    return unavailable
  }
}

const improvementSchema=z.discriminatedUnion('status',[
 z.object({status:z.literal('unavailable')}).strict(),
 z.object({status:z.literal('ready')}).strict(),
 z.object({status:z.literal('processing'),answer:z.string().max(30000)}).strict(),
 z.object({status:z.literal('saved'),answer:z.string().max(30000),assisted:z.literal(true),result:responseSchema}).strict(),
])
export type Fi007Improvement=z.infer<typeof improvementSchema>
export async function requestFi007Improvement(ctx:Lf05Context,q:Lf05Question,a:Lf05Attempt,answer?:string):Promise<Fi007Improvement>{
 if(!fi007SyntheticEnabled()||q.id!=='BUS-LF05-02-16'||!fi007QuestionSupported(q)||a.phase!=='submitted'||
 a.user_id!==ctx.userId||a.course_id!==ctx.courseId||q.course_id!==ctx.courseId||a.question_id!==q.id||
 a.content_fingerprint!==q.content_fingerprint||!Number.isFinite(Date.parse(a.expires_at))||Date.parse(a.expires_at)<=Date.now())return unavailable
 try{
  const {data,error}=await ctx.client.functions.invoke('fi007-written-marking',{body:{
   action:answer===undefined?'improvement_status':'improvement_mark',questionId:q.id,attemptId:a.attempt_id,
   revision:a.revision,contentFingerprint:q.content_fingerprint,...(answer===undefined?{}:{answer}),
  }})
  if(error)return unavailable
  const parsed=improvementSchema.safeParse(data)
  if(!parsed.success)return unavailable
  if(parsed.data.status==='saved'){
   const result=parseFi007Result(parsed.data.result,q.marks_style)
   if(result.status!=='marked'&&result.status!=='review_required')return unavailable
  }
  return parsed.data
 }catch{return unavailable}
}
