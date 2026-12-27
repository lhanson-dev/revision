import { useEffect, useRef, useState } from 'react'
import { Button } from './ui'
import type { Lf05Attempt, Lf05Context, Lf05Question } from '../services/progress/lf05-written-practice-service'
import { requestFi007Marking, requestFi007Improvement, type Fi007Improvement, type Fi007Result } from '../services/progress/fi007-marking-service'

/** Keyed by the exact submitted owner/attempt/version in the shared LF-05 panel.
 * Never initiates marking merely because the learner returns to a saved answer.
 */
export function Fi007WrittenFeedback({context, question, attempt}: {
  context: Lf05Context; question: Lf05Question; attempt: Lf05Attempt
}) {
  const [result, setResult] = useState<Fi007Result>({status:'unavailable'})
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const requestVersion = useRef(0)
  const inFlight = useRef(false)
  useEffect(() => {
    const version = ++requestVersion.current
    void requestFi007Marking(context, question, attempt, 'status').then(next => {
      if (version === requestVersion.current) setResult(next)
    })
    return () => { requestVersion.current++; inFlight.current = false }
  }, [context, question, attempt])

  async function request(action: 'status' | 'mark') {
    if (inFlight.current) return
    inFlight.current = true
    const version = ++requestVersion.current
    setBusy(true); setMessage('')
    try {
      const next = await requestFi007Marking(context, question, attempt, action)
      if (version !== requestVersion.current) return
      if (next.status === 'unavailable') {
        // Preserve the existing self-review option and do not invent a result.
        setMessage('The marking result could not be confirmed. Your submitted answer is still saved.')
        setResult({status:'unavailable'})
      } else {
        setResult(next)
      }
    } finally {
      if (version === requestVersion.current) { inFlight.current = false; setBusy(false) }
    }
  }
  if (result.status === 'unavailable' && !message) return null
  return <section className="mark-guidance" aria-label="Revision marking">
    <h4>Revision marking</h4>
    <p>Synthetic engineering test only — not a mark for real learner work.</p>
    {busy && <p role="status" aria-live="polite">{result.status === 'ready' ? 'Checking your answer…' : 'Checking saved marking result…'}</p>}
    {message && <p role="alert">{message}</p>}
    {result.status === 'ready' && <Button disabled={busy} onClick={() => void request('mark')}>Mark my answer</Button>}
    {result.status === 'processing' && <p role="status">Marking is in progress. Check your saved result.</p>}
    {(result.status === 'processing' || message) && <Button variant="secondary" disabled={busy} onClick={() => void request('status')}>Check saved mark</Button>}
    {result.status === 'review_required' && <p role="status">A reliable mark could not be confirmed. Use the self-review guidance below.</p>}
    {result.status === 'marked' && <>
      <p role="status"><strong>{result.mark} / {result.maxMark} marks</strong></p>
      <p>{result.feedback}</p>
      <h5>How to improve</h5>
      <p>{result.improvement}</p>
      <Improvement context={context} question={question} attempt={attempt}/>
    </>}
  </section>
}

function Improvement({context,question,attempt}:{context:Lf05Context;question:Lf05Question;attempt:Lf05Attempt}){
 const [state,setState]=useState<Fi007Improvement>({status:'unavailable'})
 const [editing,setEditing]=useState(false)
 const [answer,setAnswer]=useState(attempt.first_answer_text)
 const [busy,setBusy]=useState(false)
 const [error,setError]=useState('')
 const requestId=useRef(0)
 const inFlight=useRef(false)
 useEffect(()=>{
  const version=++requestId.current
  void requestFi007Improvement(context,question,attempt).then(next=>{if(version===requestId.current)setState(next)})
  return ()=>{requestId.current++;inFlight.current=false}
 },[context,question,attempt])
 async function run(submit:boolean){
  if(inFlight.current)return
  inFlight.current=true
  const version=++requestId.current
  setBusy(true);setError('')
  try{
   const next=await requestFi007Improvement(context,question,attempt,submit?answer:undefined)
   if(version!==requestId.current)return
   if(next.status==='unavailable'){setError('The improved answer or mark could not be confirmed. Check the saved result before resubmitting.');return}
   setState(next)
  }finally{if(version===requestId.current){inFlight.current=false;setBusy(false)}}
 }
 if(state.status==='unavailable')return null
 return <div className="mark-guidance" aria-label="Assisted improvement">
  <h5>Improve your answer</h5>
  <p>Your original answer and mark stay unchanged. This improvement is assisted practice, not independent exam evidence.</p>
  {state.status==='ready'&&!editing&&<Button onClick={()=>setEditing(true)}>Improve my answer</Button>}
  {state.status==='ready'&&editing&&<>
   <label className="answer-label">Your improved answer<textarea rows={8} maxLength={30000} value={answer} disabled={busy} onChange={e=>setAnswer(e.target.value)}/></label>
   <p>Your improved answer is saved when you submit it for marking.</p>
   <Button disabled={busy||answer.trim()===attempt.first_answer_text.trim()||answer.trim().length<100} onClick={()=>void run(true)}>Mark my improved answer</Button>
  </>}
  {busy&&<p role="status">Checking your improved answer…</p>}
  {error&&<p role="alert">{error}</p>}
  {(state.status==='processing'||error)&&<Button variant="secondary" disabled={busy} onClick={()=>void run(false)}>Check saved improvement</Button>}
  {(state.status==='processing'||state.status==='saved')&&<label className="answer-label">Saved assisted answer<textarea rows={8} readOnly value={state.answer}/></label>}
  {state.status==='saved'&&state.result.status==='marked'&&<>
   <p role="status"><strong>Improved answer: {state.result.mark} / {state.result.maxMark} marks</strong></p>
   <p>{state.result.feedback}</p><p>{state.result.improvement}</p>
  </>}
  {state.status==='saved'&&state.result.status==='review_required'&&<p role="status">Your improved answer is saved, but a reliable mark could not be confirmed.</p>}
 </div>
}
