import type { CSSProperties, ReactNode } from 'react'
import { Button } from './ui'

/** One course-owned exam activity frame, for both recommended questions and paper practice. */
export function ExamPrepActivityFrame({ label, title, eyebrow, detail, style, onBack, backDisabled, children }: {
  label: string
  title: string
  eyebrow: string
  detail?: string
  style: CSSProperties
  onBack?: () => void
  backDisabled?: boolean
  children: ReactNode
}) {
  return (
    <section className="exam-prep-activity" aria-label={label} style={style}>
      <header className="exam-prep-activity__header">
        {onBack && <Button variant="secondary" className="exam-prep-activity__back" disabled={backDisabled} onClick={onBack}>Back to Exam Prep</Button>}
        <div>
          <p className="ui-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {detail && <p>{detail}</p>}
        </div>
      </header>
      {children}
    </section>
  )
}
