import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { HomeTask } from './home-task'
import { resolveSubjectIdentity } from './subject-palette'
import { Button, FeedbackBar, Status, PracticeActivityWorkspace, PracticeProgressBar, PracticeBarTitle, PracticeQuestionView, accentStyle } from './ui'

export function displayQuickCheckTerm(term: string) {
  return term.charAt(0).toLocaleUpperCase() + term.slice(1)
}

export function quickCheckDefinition(prompt: string) {
  const text = prompt.replace(/^Which concept or approach completes this definition\?\s*/i, '')
  const blank = /_{3,}/.exec(text)
  return blank ? { pre: text.slice(0, blank.index), post: text.slice(blank.index + blank[0].length), hasBlank: true } : { pre: prompt, post: '', hasBlank: false }
}

interface Question {
  prompt: string
  options: readonly string[]
  correctOption: number
  explanation: string
}

interface Props {
  task: HomeTask
  questions: readonly Question[]
  index: number
  actualMinutes: number
  selected: number | null
  retryOption: number | null
  checked: boolean
  saving: boolean
  error: string
  results: readonly boolean[]
  finishedBooking: ReactNode
  completionPending: boolean
  onRetryCompletion: () => void
  onSelect: (index: number) => void
  onCheck: () => void
  onNext: () => void
  onBack: () => void
  onFinish: () => void
}

/** Presentation only: the parent retains evidence, dose and planner ownership. */
export function HomeQuickCheck({ task, questions, index, actualMinutes, selected, retryOption, checked, saving, error, results, finishedBooking, completionPending, onRetryCompletion, onSelect, onCheck, onNext, onBack, onFinish }: Props) {
  const [summary, setSummary] = useState(false)
  const question = questions[index]
  const titleRef = useRef<HTMLDivElement>(null)
  const nextRef = useRef<HTMLDivElement>(null)
  const summaryRef = useRef<HTMLHeadingElement>(null)
  const identity = resolveSubjectIdentity(task.subjectId, task.subjectName)
  const last = index + 1 === questions.length
  const right = selected === question?.correctOption
  const picked = selected === null ? '' : question?.options[selected] ?? ''

  useEffect(() => {
    if (summary) summaryRef.current?.focus()
    else if (checked && !saving) nextRef.current?.querySelector('button')?.focus()
    else if (!checked) titleRef.current?.focus()
  }, [summary, checked, saving, index])

  function advance() {
    if (!checked || saving || completionPending) return
    if (last) setSummary(true)
    else onNext()
  }

  function keyboard(event: KeyboardEvent<HTMLElement>) {
    const target = event.target as HTMLElement
    if (summary || saving || !question || event.repeat || event.altKey || event.ctrlKey || event.metaKey || target.closest('input, textarea, select, [contenteditable="true"]')) return
    if (completionPending) {
      // Enter must never advance past the final saved answer while Plan confirmation is retryable.
      // Let a focused native button handle Enter normally, avoiding a double request.
      if (checked && event.key === 'Enter' && !target.closest('button, a')) {
        event.preventDefault()
        onRetryCompletion()
      }
      return
    }
    const option = 'abcd'.indexOf(event.key.toLowerCase())
    if (!checked && retryOption === null && option >= 0 && option < question.options.length) {
      event.preventDefault()
      onSelect(option)
    } else if (event.key === 'Enter' && (!target.closest('button, a') || target.closest('[data-quick-action], .ui-answer-option'))) {
      event.preventDefault()
      if (checked) advance()
      else if (selected !== null) onCheck()
    }
  }

  return (
    <PracticeActivityWorkspace label={`Practice: ${task.topicLabel}, quick check`} subjectMark={identity.mark}
      accentStyle={accentStyle(identity.hue)} onClose={saving ? () => {} : onBack}
      bar={questions.length ? <PracticeProgressBar total={questions.length} done={results.length} topicName={task.topicLabel} /> : <PracticeBarTitle title={task.topicLabel} />}>
      <div className="practice-focused-quick-check" onKeyDown={keyboard}>
        {!summary && questions.length > 0 && <p className="ui-eyebrow">about {Math.max(1, Math.round((questions.length - index) * actualMinutes / questions.length))} min left</p>}
        {task.source === 'planner' && actualMinutes !== task.estimatedMinutes && <p role="status">This topic has about {actualMinutes} minutes of supported practice. Your original {task.estimatedMinutes}-minute plan allocation is unchanged.</p>}
        {error && <Status tone="error">{error}</Status>}
        {retryOption !== null && !checked && !saving && <p role="status">Your answer may already be saved. Retry the same choice to protect your progress.</p>}
        {!question ? <Status tone="warning">This quick check is no longer available for the recommended topic.</Status> : summary ? (
          <div className="practice-summary">
            <header className="practice-summary__head"><p className="ui-eyebrow">Quick check done · answers saved</p><h2 className="practice-summary__hero" ref={summaryRef} tabIndex={-1}>{results.filter(Boolean).length} of {questions.length} right</h2></header>
            <section className="practice-panel"><h3>Worth another look</h3>{results.some(result => !result) ? <ul>{questions.map((item, position) => !results[position] && <li key={position}><strong>{displayQuickCheckTerm(item.options[item.correctOption])}</strong><p>{item.explanation}</p></li>)}</ul> : <p>Nothing to go over from this set.</p>}</section>
            {finishedBooking}
            <Button onClick={onFinish}>Back to Practice</Button>
          </div>
        ) : (
          <>
            <div ref={titleRef} tabIndex={-1}>
              <PracticeQuestionView eyebrow={`Question ${index + 1}`} level="Quick check" marksLabel="1 mark"
                prompt={question.prompt} options={question.options.map((option, position) => ({
                  text: displayQuickCheckTerm(option),
                  state: checked ? position === question.correctOption ? 'correct' : position === selected ? 'wrong' : 'idle' : position === selected ? 'selected' : 'idle',
                }))} locked={checked} optionsLocked={retryOption !== null} busy={saving} onPick={onSelect}
                showConfidence={false} onConfidence={() => {}} />
            </div>
            {checked ? <div ref={nextRef} className="practice-feedback-region" aria-live="polite">
              <FeedbackBar tone={right ? 'correct' : 'wrong'} title={right ? 'Correct.' : 'Not quite.'}
                picked={right ? undefined : `The answer is ${question.options[question.correctOption]}.`} explanation={question.explanation}>
                {last && completionPending ? <Button disabled={saving} onClick={onRetryCompletion}>Retry confirming session</Button>
                  : <Button data-quick-action="next" disabled={saving} onClick={advance}>{last ? 'See how it went' : 'Next question'}</Button>}
              </FeedbackBar>
            </div> : <div className="practice-summary__actions">
              <Button data-quick-action="check" aria-disabled={selected === null || saving} disabled={saving} onClick={() => { if (selected !== null && !saving) onCheck() }}>{saving ? 'Saving answer…' : selected === null ? 'Pick an answer to check' : `Check “${displayQuickCheckTerm(picked)}”`}</Button>
              <p>Each answer is saved as evidence. One answer alone doesn’t decide your understanding or exam readiness.</p>
            </div>}
          </>
        )}
      </div>
    </PracticeActivityWorkspace>
  )
}
