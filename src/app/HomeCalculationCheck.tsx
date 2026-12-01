import type { ReactNode } from 'react'
import type { AnswerConfidence } from '../engine/evidence/evidence'
import type { CalculationPracticeQuestion } from './practice-questions'
import type { HomeTask } from './home-task'
import { Button, Status, FeedbackBar, PracticeActivityWorkspace, PracticeBarTitle, PracticeCalculationView, accentStyle } from './ui'
import { resolveSubjectIdentity } from './subject-palette'

type Props = {
  task: HomeTask
  question: CalculationPracticeQuestion
  typedAnswer: string
  attemptConfidence: AnswerConfidence | null
  onTypedAnswer: (value: string) => void
  onCheck: (confidence: AnswerConfidence) => void
  result: { correct: boolean; typed: string } | null
  saving: boolean
  error: string
  completed: boolean
  completionPending: boolean
  onRetryCompletion: () => void
  finishedBooking: ReactNode
  onBack: () => void
  onFinish: () => void
}

/** One existing authored calculation: do not reveal its published answer until
 * the student's number has been scored and safely saved as evidence.
 */
export function HomeCalculationCheck({
  task, question, typedAnswer, attemptConfidence, onTypedAnswer, onCheck, result, saving, error,
  completed, completionPending, onRetryCompletion, finishedBooking,
  onBack, onFinish,
}: Props) {
  const identity = resolveSubjectIdentity(task.subjectId, task.subjectName)
  return (
    <PracticeActivityWorkspace label={`Practice: ${task.topicLabel}, calculation recheck`} subjectMark={identity.mark}
      accentStyle={accentStyle(identity.hue)} onClose={saving ? () => {} : onBack}
      bar={<PracticeBarTitle title={`${task.topicLabel} · Calculation recheck`} />}>
      {error && <Status tone="error">{error}</Status>}
      <PracticeCalculationView eyebrow="Question 1" level={question.level} marksLabel={`${question.marks} ${question.marks === 1 ? 'mark' : 'marks'}`}
        context={question.context} table={question.table} prompt={question.prompt} answer={typedAnswer} onAnswerChange={onTypedAnswer}
        unitLabel={question.unit} result={result ? result.correct ? 'right' : 'wrong' : null}
        locked={Boolean(result) || completionPending} answerLocked={attemptConfidence !== null}
        showConfidence={!result && Boolean(typedAnswer.trim())} retryConfidence={attemptConfidence} onConfidence={onCheck} busy={saving} />
      {attemptConfidence && !result && !saving && <p role="status">The first save was not confirmed. Retry the same answer and confidence to protect your recorded progress.</p>}
      {result && <div className="practice-feedback-region" aria-live="polite">
        <p className="ui-eyebrow">Answer saved</p>
        <FeedbackBar tone={result.correct ? 'correct' : 'wrong'} title={result.correct ? 'Correct final number' : 'Not the expected final number'}
          picked={`Your answer: ${result.typed}. Published answer: ${question.answerText}.`}
          explanation={question.workings ? `Worked answer\n${question.workings}` : 'This checks one final number, not your working or method.'}
          note="This single result does not establish mastery or verify your working.">
          {completionPending && <Button disabled={saving} onClick={onRetryCompletion}>Retry confirming Plan completion</Button>}
          {completed && <Button onClick={onFinish}>Back to Practice</Button>}
        </FeedbackBar>
        {finishedBooking}
      </div>}
    </PracticeActivityWorkspace>
  )
}
