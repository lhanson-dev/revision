import { useEffect, useRef, useState } from 'react'
import { Button } from './ui'
import type { Lf05Attempt, Lf05Context, Lf05Question } from '../services/progress/lf05-written-practice-service'
import { requestFi007Marking, type Fi007Result } from '../services/progress/fi007-marking-service'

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
    </>}
  </section>
}
