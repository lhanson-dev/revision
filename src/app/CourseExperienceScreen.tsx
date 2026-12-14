import { useEffect, useMemo, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { LearningContentAdapter } from '../engine/content/content-adapter'
import type { LearningEvidence } from '../engine/evidence/evidence'
import { createSupabaseEvidenceStore, loadLearningEvidence, recordLearningEvidence } from '../services/progress/learning-evidence-service'
import { loadLearnExposures, markLearnPageReviewed, type LearnPageExposure } from '../services/progress/learn-exposure-service'
import type { LearnerCourseMembership } from '../services/courses/learner-course-service'
import {
  loadUpcomingPublicExamAssessments,
  type CourseExamAssessment,
} from '../services/planning/course-exam-date-service'
import { CourseHeader, courseSectionLabels as sectionLabels } from './CourseHeader'
import { loadSavedWork, type SavedWork } from './saved-work'
import { ExamPrepSection } from './ExamPrepSection'
import { Lf05WrittenPracticePanel } from './Lf05WrittenPracticePanel'
import { ExamSimulator } from './ExamSimulator'
import { HomeFocusedActivity } from './HomeFocusedActivity'
import { fallbackHomeTasks, authoredQuestionsForTask, authoredFlashcardsForTask, type HomeTask } from './home-task'
import { resolveHomeExamQuestion } from './home-exam-question'
import { FocusedLearningWorkspace } from './FocusedLearningWorkspace'
import { LearnReadingWorkspace } from './LearnReadingWorkspace'
import type { GuidedMethodRepair } from './practice-repair'
import {
  availableCourseSections,
  availablePaperSections,
  createCourseLearningState,
  createModuleLearningState,
  paperLabel,
  type CatalogueCourse,
  type CatalogueSubject,
  type CourseSection,
  type ModuleLearningState,
} from './catalogue-model'
import { findCatalogueCourse, type LearnerProgrammeCourse } from './learner-programme'
import { ProgressIntro } from './ProgressIntro'
import { progressMeasuresFor, progressSummarySentence, readinessAcross, readinessFor, type ProgressNextAction } from './progress-summary'
import { useProgrammeFi001Progress } from './use-programme-fi001-progress'
import type { PaperSection } from './navigation'
import { resolveSubjectIdentity } from './subject-palette'
import { lastFlashcardRatings } from './practice-flashcards'
import { lastAnsweredByContent } from './practice-questions'
import { topicLearningStatus, topicProgressFor, understandingCounts } from './topic-status'
import { Button, Icon, LoadingState, ProgressMeasures, RevSuggestionCard, Status, StatusBadge } from './ui'

type CourseExperienceScreenProps = {
  /** Authenticated learner exam-draft persistence; Supabase enforces owner RLS. */
  examRecoveryEnabled?: boolean
  client: SupabaseClient
  userId: string
  catalogue: readonly CatalogueSubject[]
  memberships: readonly LearnerCourseMembership[]
  courseId: string
  moduleId?: string | null
  section: CourseSection | PaperSection
  learnPageId?: string | null
  guidedRepair?: GuidedMethodRepair | null
  practiceTopicId?: string | null
  focusedActivity?: HomeTask | null
  onCloseFocusedActivity?: () => void
  onStartRecommendedActivity?: (task: HomeTask) => void
  onOpenCourses: () => void
  onOpenCourseSection: (courseId: string, section: CourseSection) => void
  onOpenModuleSection: (courseId: string, moduleId: string, section: PaperSection) => void
  onOpenLearnPage: (pageId: string) => void
  onOpenPracticeTopic: (topicId: string) => void
  onOpenSavedWork: (item: SavedWork) => void
  onOpenRev: (draft?: string) => void
  onOpenHome: () => void
}

type ExamDateStatus = 'loading' | 'ready' | 'error'

function activityLabel(activity: 'flashcards' | 'quick-check' | 'exam-question') {
  if (activity === 'flashcards') return 'Flashcards'
  if (activity === 'exam-question') return 'Exam practice'
  return 'Quick check'
}

function recommendationHeading(topic: string, activity: 'flashcards' | 'quick-check' | 'exam-question') {
  if (activity === 'flashcards') return `Let's refresh ${topic} with flashcards`
  if (activity === 'exam-question') return `Let's use ${topic} in an exam question`
  return `Let's practise ${topic} with a quick check`
}

function recommendationCopy(recommendation: NonNullable<ModuleLearningState['recommendation']>) {
  if (recommendation.activity === 'flashcards') {
    return recommendation.readinessScore === null
      ? 'Flashcards are the best next step because REV needs a stronger picture of your core recall before moving on to more application work.'
      : 'Flashcards are the best next step because recall is currently the weakest part of the evidence for this topic.'
  }

  if (recommendation.activity === 'exam-question') {
    return 'An exam question is the best next step because REV needs to see how this knowledge performs in an exam-style response.'
  }

  if (recommendation.evidenceCount === 0) {
    return 'A quick check is the best starting point because REV has no scored evidence for this topic yet. It will show how well you can apply what you know.'
  }

  return recommendation.readinessScore === null
    ? 'A quick check is the best next step because REV needs more evidence of how well you can apply the knowledge, not just recall it.'
    : 'A quick check is the best next step because application is currently the weakest part of the evidence for this topic.'
}

function localDateKey(date: Date) {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

function examCountdown(value: string, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const target = new Date(`${value}T00:00:00`).getTime()
  const days = Math.max(0, Math.ceil((target - today) / 86_400_000))
  if (days === 0) return 'Today'
  if (days === 1) return '1 day to go'
  return `${days} days to go`
}

function examCountdownShort(date: string) {
  const text = examCountdown(date)
  return text.replace(' to go', '')
}

function findNextCourseExam(
  assessments: readonly CourseExamAssessment[],
  course: CatalogueCourse,
  catalogue: readonly CatalogueSubject[],
  memberships: readonly LearnerCourseMembership[],
) {
  const moduleIds = new Set(course.modules.map((adapter) => adapter.manifest.id))
  const activeCourseIds = new Set(memberships.map((membership) => membership.courseId))
  const activeSubjectCourseCount = catalogue
    .flatMap((subject) => subject.courses)
    .filter((candidate) => candidate.subjectId === course.subjectId && activeCourseIds.has(candidate.id))
    .length

  return assessments.find((assessment) => {
    if (assessment.courseId) return assessment.courseId === course.id
    if (assessment.moduleId) return moduleIds.has(assessment.moduleId)
    return assessment.subjectId === course.subjectId && activeSubjectCourseCount === 1
  }) ?? null
}

function withPreferredTopic(adapter: LearningContentAdapter, topicId?: string | null): LearningContentAdapter {
  if (!topicId) return adapter
  const preferred = adapter.getTopic(topicId)
  if (!preferred) return adapter
  return {
    ...adapter,
    listTopics: () => [preferred, ...adapter.listTopics().filter((topic) => topic.id !== topicId)],
  }
}

function ProgressPanel({ client, userId, catalogue, memberships, states, programmeCourse, topics, onAction }: {
  client: SupabaseClient
  userId: string
  catalogue: readonly CatalogueSubject[]
  memberships: readonly LearnerCourseMembership[]
  states: readonly ModuleLearningState[]
  programmeCourse: LearnerProgrammeCourse
  topics: ReturnType<LearningContentAdapter['listTopics']>
  onAction: (action: ProgressNextAction) => void
}) {
  const { nextAction: action, loading, plannerLoading, plannerError, error } = useProgrammeFi001Progress(client, userId, catalogue, memberships)
  const measures = progressMeasuresFor(states)
  const readiness = states.length === 1 ? readinessFor(states[0]) : readinessAcross(states)
  const { hue } = resolveSubjectIdentity(programmeCourse.subject.id, programmeCourse.subject.name)
  const knowledge = new Map(states.flatMap((state) => state.topicKnowledge.topics.map((item) => [item.topicId, { band: item.band, answered: state.evidence.some((entry) => entry.topicId === item.topicId), count: state.evidence.filter((entry) => entry.topicId === item.topicId).length }] as const)))
  return (
    <>
      {(loading || plannerLoading) && <Status tone="info">Checking your current Plan recommendation…</Status>}
      {(plannerError || error) && <Status tone="warning">Your course progress is available, but your programme recommendation could not be checked. Open Home or Plan for your next activity.</Status>}
      <ProgressIntro sentence={progressSummarySentence(measures, action?.topicName ?? null)} action={action} onAction={onAction} />
      <ProgressMeasures hue={hue} covered={measures.covered} total={measures.total} understanding={measures.understanding} readiness={readiness.value} readinessNote={readiness.note} />
      <section className="home-section" aria-labelledby="course-topic-progress-title">
        <div className="section-heading"><div><p className="eyebrow">Topic by topic</p><h2 id="course-topic-progress-title">Where you are in each topic</h2></div></div>
        <ul className="progress-topic-list">
          {topics.map((topic) => {
            const item = knowledge.get(topic.id)
            const status = topicLearningStatus(item?.band ?? 'not-enough-evidence', item?.answered ?? false)
            const count = item?.count ?? 0
            return (
              <li key={topic.id}>
                <span className="progress-topic-list__name"><strong>{topic.shortTitle}</strong><small>{count === 0 ? 'No answers yet' : `${count} ${count === 1 ? 'answer' : 'answers'}`}</small></span>
                <StatusBadge status={status} size="sm" />
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}

/** Course section orientation is subordinate to REV; only durable work gets an in-progress state. */
function CourseSectionSpotlights({ sections, savedWork, savedStatus, reviewedCount, onOpenSection, onOpenSavedWork, onRetry }: {
  sections: readonly CourseSection[]
  savedWork: readonly SavedWork[]
  savedStatus: 'loading' | 'ready' | 'error'
  reviewedCount: number
  onOpenSection: (section: CourseSection) => void
  onOpenSavedWork: (item: SavedWork) => void
  onRetry: () => void
}) {
  const modes = [
    { id: 'learn', name: 'Learn', icon: 'book', description: 'Work through topics with clear explanations and examples.' },
    { id: 'practice', name: 'Practice', icon: 'pencil', description: 'Use flashcards and questions to check what you know.' },
    { id: 'exam-prep', name: 'Exam Prep', icon: 'paper', description: 'Get familiar with paper formats and exam-style questions.' },
    { id: 'progress', name: 'Progress', icon: 'progress', description: "See what you’ve covered and where to focus next." },
  ] as const
  return <section className="course-overview-spotlights" aria-labelledby="course-overview-spotlights-heading">
    <div className="course-overview-spotlights__heading">
      <h2 id="course-overview-spotlights-heading">Explore this course</h2>
      <p>Choose how to study, or return to saved work.</p>
    </div>
    <div className="course-overview-spotlights__grid">
      {modes.filter(mode => sections.includes(mode.id)).map(mode => {
        const saved = mode.id === 'practice' ? savedWork.find(item => item.kind === 'practice')
          : mode.id === 'exam-prep' ? savedWork.find(item => item.kind === 'exam') : undefined
        return <article
          className={saved ? 'course-overview-spotlight course-overview-spotlight--saved' : 'course-overview-spotlight'}
          key={mode.id}
        >
          <div className="course-overview-spotlight__body">
            <div className="course-overview-spotlight__topline">
              <h3>{mode.name}</h3>
              <span className="course-overview-spotlight__arrow" aria-hidden="true"><Icon name="arrow-right" size="compact" /></span>
            </div>
            {saved ? <p className="course-overview-spotlight__state"><Icon name="clock" size="inline" /> In progress</p> : null}
            <p className="course-overview-spotlight__description">{saved ? `${saved.title} · ${saved.detail}` :
              mode.id === 'learn' && reviewedCount > 0 ? `${reviewedCount} ${reviewedCount === 1 ? 'page' : 'pages'} reviewed` : mode.description}</p>
            {saved ? <span className="course-overview-spotlight__continue">{saved.actionLabel}</span> : null}
          </div>
          <span className="course-overview-spotlight__icon" aria-hidden="true"><Icon name={mode.icon} size="large" /></span>
          <button
            type="button"
            className="course-overview-spotlight__action"
            aria-label={saved ? saved.actionLabel : `Open ${mode.name}`}
            onClick={() => saved ? onOpenSavedWork(saved) : onOpenSection(mode.id)}
          />
        </article>
      })}
    </div>
    {savedStatus === 'loading' && <p className="course-overview-spotlights__note" role="status">Checking saved activities…</p>}
    {savedStatus === 'error' && <div className="course-overview-spotlights__note" role="status">
      Saved activities could not be checked. <Button variant="tertiary" onClick={onRetry}>Try again</Button>
    </div>}
  </section>
}

export function CourseExperienceScreen({
  client,
  userId,
  examRecoveryEnabled = true,
  catalogue,
  memberships,
  courseId,
  moduleId,
  section: requestedSection,
  learnPageId,
  guidedRepair,
  practiceTopicId,
  focusedActivity,
  onCloseFocusedActivity,
  onStartRecommendedActivity,
  onOpenCourses,
  onOpenCourseSection,
  onOpenModuleSection,
  onOpenLearnPage,
  onOpenPracticeTopic,
  onOpenSavedWork,
  onOpenRev,
  onOpenHome,
}: CourseExperienceScreenProps) {
  const resolved = useMemo(() => findCatalogueCourse(catalogue, courseId), [catalogue, courseId])
  const active = memberships.some((membership) => membership.courseId === courseId)
  const [evidence, setEvidence] = useState<LearningEvidence[]>([])
  const [reviewedPages, setReviewedPages] = useState<LearnPageExposure[]>([])
  const [loading, setLoading] = useState(true)
  const [evidenceError, setEvidenceError] = useState('')
  const [savingEvidence, setSavingEvidence] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [examAssessments, setExamAssessments] = useState<CourseExamAssessment[]>([])
  const [examDateStatus, setExamDateStatus] = useState<ExamDateStatus>('loading')
  const [savedWork, setSavedWork] = useState<SavedWork[]>([])
  const [savedStatus, setSavedStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [savedRefresh, setSavedRefresh] = useState(0)

  useEffect(() => {
    if (!resolved || !active || !['overview', 'practice'].includes(requestedSection)) return
    let mounted = true
    void loadSavedWork(client, userId, [resolved])
      .then(result => {
        if (!mounted) return
        setSavedWork(result.items)
        // A timed-exam read outage must not hide valid Practice-topic indicators.
        setSavedStatus((requestedSection === 'practice' ? result.practiceError : result.partialError) ? 'error' : 'ready')
      })
      .catch(() => {
        if (mounted) { setSavedWork([]); setSavedStatus('error') }
      })
    return () => { mounted = false }
  }, [client, userId, resolved, active, requestedSection, savedRefresh])

  useEffect(() => {
    let current = true
    if (!resolved || !active) return () => { current = false }
    const store = createSupabaseEvidenceStore(client)
    Promise.all([
      Promise.all(resolved.course.modules.map((adapter) => loadLearningEvidence(store, userId, adapter.manifest.id))),
      loadLearnExposures(client, userId),
    ])
      .then(([items, exposures]) => {
        if (!current) return
        setEvidence(items.flat())
        setReviewedPages(exposures)
        setEvidenceError('')
      })
      .catch((error: unknown) => {
        if (current) setEvidenceError(error instanceof Error ? error.message : 'Could not load course progress.')
      })
      .finally(() => {
        if (current) setLoading(false)
      })
    return () => { current = false }
  }, [active, client, resolved, userId])

  useEffect(() => {
    let current = true
    if (!resolved || !active) return () => { current = false }
    loadUpcomingPublicExamAssessments(client, userId, localDateKey(new Date()))
      .then((items) => {
        if (!current) return
        setExamAssessments(items)
        setExamDateStatus('ready')
      })
      .catch(() => {
        if (!current) return
        setExamAssessments([])
        setExamDateStatus('error')
      })
    return () => { current = false }
  }, [active, client, resolved, userId])

  async function saveReviewedPage(adapter: LearningContentAdapter, pageId: string, topicId: string) {
    if (!resolved || !active) throw new Error('This course is not in your active programme.')
    const exactPage = adapter.listLearnChapters().flatMap(chapter => chapter.groups.flatMap(group => group.pages))
      .find(page => page.id === pageId && page.topicId === topicId)
    if (!exactPage || !resolved.course.modules.some(module => module.manifest.id === adapter.manifest.id)) {
      throw new Error('This Learn page is not available for your saved course.')
    }
    const saved = await markLearnPageReviewed(client, {
      userId, courseId: resolved.course.id, moduleId: adapter.manifest.id, topicId, pageId,
    })
    setReviewedPages(current => [...current.filter(item => !(item.courseId === saved.courseId
      && item.moduleId === saved.moduleId && item.pageId === saved.pageId)), saved])
  }

  async function saveLearningEvidence(item: LearningEvidence) {
    setSavingEvidence(true)
    setSaveError('')
    try {
      const store = createSupabaseEvidenceStore(client)
      const saved = await recordLearningEvidence(store, userId, item)
      setEvidence((current) => [saved, ...current.filter((existing) => existing.id !== saved.id)])
    } catch (error: unknown) {
      const text = error instanceof Error ? error.message : 'Could not save this activity.'
      setSaveError(`${text} Your work is still on screen; try saving it again.`)
      throw error
    } finally {
      setSavingEvidence(false)
    }
  }

  if (!resolved) {
    return (
      <main className="dashboard page-screen">
        <Status tone="warning">This saved course is not available in the current published catalogue. Historical evidence has been kept, but Revision will not silently substitute another course.</Status>
        <Button onClick={onOpenCourses}>Back to Courses</Button>
      </main>
    )
  }

  if (!active) {
    return (
      <main className="dashboard page-screen">
        <header className="page-heading"><p className="eyebrow">Course not in active programme</p><h1>{resolved.label}</h1><p>This course is published in Revision but it is not currently one of your saved courses.</p></header>
        <Button onClick={onOpenCourses}>Back to Courses</Button>
      </main>
    )
  }

  if (loading) return <LoadingState className="page-screen">Loading {resolved.label}…</LoadingState>

  const { course, subject, label } = resolved
  // Never render zero coverage, understanding or readiness from an incomplete
  // evidence/exposure load. Learn reading itself remains usable.
  if (evidenceError && requestedSection !== 'learn') return (
    <main className="dashboard page-screen" aria-label="Course progress temporarily unavailable">
      <Status tone="warning">Your saved course progress could not be loaded. Revision cannot safely show your progress or recommend a scored activity until it can check your records.</Status>
      <Button onClick={() => window.location.reload()}>Retry loading progress</Button>
      <Button variant="secondary" onClick={() => onOpenCourseSection(course.id, 'learn')}>Open Learn instead</Button>
    </main>
  )

  if (course.sharedLearning) {
    const state = createCourseLearningState(course, evidence, reviewedPages)
    const sections = availableCourseSections(course)
    const section = sections.includes(requestedSection as CourseSection) ? requestedSection as CourseSection : 'overview'
    const adapter = course.learningAdapter
    const practiceAdapter = withPreferredTopic(adapter, practiceTopicId)
    const topics = adapter.listTopics()
    const recommendation = state.recommendation
    const recommendationTopic = state.recommendationTopic
    const recommendationSection: CourseSection = recommendation?.activity === 'exam-question' ? 'exam-prep' : 'practice'
    // Keep the already selected course-local recommendation; do not manufacture a Plan commitment.
    const recommendedTask = fallbackHomeTasks([state], [resolved], 1)[0]
    const supportedTask = recommendedTask && (recommendedTask.activityType === 'flashcards' ? authoredFlashcardsForTask(recommendedTask).length > 0
      : recommendedTask.activityType === 'quick-check' ? authoredQuestionsForTask(recommendedTask).length > 0
      : recommendedTask.activityType === 'exam-question' ? Boolean(resolveHomeExamQuestion(recommendedTask, [resolved])) : false) ? recommendedTask : null
    const canStart = Boolean(supportedTask && onStartRecommendedActivity)
    const nextExam = findNextCourseExam(examAssessments, course, catalogue, memberships)
    const { hue } = resolveSubjectIdentity(subject.id, subject.name)
    const understanding = understandingCounts([state])
    return (
      <main className="dashboard screen-dashboard page-screen paper-screen" aria-labelledby="course-page-title">
        <CourseHeader course={course} subjectName={subject.name} navLabel={label} sections={sections} section={section} titleId="course-page-title" onOpenCourses={onOpenCourses} onOpenSection={(next) => onOpenCourseSection(course.id, next)} />

        {evidenceError && <Status tone="warning">{evidenceError}</Status>}

        {section === 'overview' && <div className="paper-section-content course-overview-content course-overview-v2">
          <section className="course-overview-decision" aria-label="Course next step and overall progress">
            <div className="course-overview-rev">
              <RevSuggestionCard
                variant="hero"
                eyebrow="REV’s advice"
                title="Your next useful step"
                reason={recommendation && recommendationTopic ? `${recommendationHeading(recommendationTopic.shortTitle, recommendation.activity)}. ${recommendationCopy(recommendation)}` : 'Start with a short Practice activity and I’ll use what you show me to help guide the next step.'}
                primaryAction={sections.includes(recommendationSection) ? { label: canStart && recommendation ? `Start ${activityLabel(recommendation.activity).toLowerCase()}` : `Open ${recommendationSection === 'exam-prep' ? 'Exam Prep' : 'Practice'}`, onClick: () => { if (supportedTask && onStartRecommendedActivity) onStartRecommendedActivity(supportedTask); else onOpenCourseSection(course.id, recommendationSection) } } : undefined}
              />
            </div>
            <section className="course-overview-summary" aria-labelledby="course-overview-summary-heading">
              <h2 id="course-overview-summary-heading">Your progress at a glance</h2>
              <ProgressMeasures
                stack
                hue={hue}
                covered={state.evidencedTopics}
                total={state.topicCount}
                understanding={understanding}
                readiness={readinessFor(state).value}
                readinessNote={readinessFor(state).note}
              />
              <p className="course-overview-exam">
                <span>Exam date</span>
                <strong>{examDateStatus === 'loading' ? 'Checking…' : examDateStatus === 'error' ? 'Unavailable' : nextExam ? examCountdownShort(nextExam.assessmentDate) : 'Not set'}</strong>
              </p>
            </section>
          </section>
          <CourseSectionSpotlights sections={sections} savedWork={savedWork.filter(item => item.courseId === course.id)} savedStatus={savedStatus}
            reviewedCount={reviewedPages.filter(item => item.courseId === course.id && course.modules.some(module => module.manifest.id === item.moduleId)).length}
            onOpenSection={next => onOpenCourseSection(course.id, next)} onOpenSavedWork={onOpenSavedWork}
            onRetry={() => { setSavedStatus('loading'); setSavedRefresh(value => value + 1) }} />
        </div>}

        {section === 'learn' && <div className="paper-section-content"><LearnReadingWorkspace adapter={adapter} pageId={learnPageId} guidedRepair={guidedRepair} onOpenPage={onOpenLearnPage} onOpenPractice={onOpenPracticeTopic} onOpenRev={onOpenRev} reviewedPages={reviewedPages.filter(item => item.courseId === course.id && item.moduleId === adapter.manifest.id).map(item => item.pageId)} onMarkReviewed={(pageId, topicId) => saveReviewedPage(adapter, pageId, topicId)} /></div>}

        {section === 'practice' && <div className="paper-section-content">{focusedActivity && focusedActivity.activityType !== 'exam-question' && focusedActivity.courseId === course.id && focusedActivity.topicId === practiceTopicId && focusedActivity.adapter.manifest.id === practiceAdapter.manifest.id && onCloseFocusedActivity ? <HomeFocusedActivity key={focusedActivity.id} client={client} userId={userId} task={focusedActivity} programme={[resolved]} backLabel="Practice" onBack={() => { onCloseFocusedActivity(); window.location.reload() }} onFinish={() => { onCloseFocusedActivity(); window.location.reload() }} /> : <FocusedLearningWorkspace key={`course-practice-${practiceTopicId ?? 'default'}`} adapter={practiceAdapter} section="practice" preferredTopicId={practiceTopicId} topicProgress={topicProgressFor(state)} lastAnsweredAt={lastAnsweredByContent(state.evidence)} flashcardRatings={lastFlashcardRatings(state.evidence)} onOpenLearnPage={onOpenLearnPage} recommendation={recommendation?.activity === 'exam-question' ? null : recommendation} saving={savingEvidence} saveError={saveError} onRecordEvidence={saveLearningEvidence} checkpointContext={{ client, userId, courseId: course.id }} savedPracticeTopics={savedWork.filter(item => item.kind === 'practice' && item.courseId === course.id && item.moduleId === practiceAdapter.manifest.id && item.topicId).map(item => ({ id: item.topicId!, detail: item.detail }))} savedPracticeStatus={savedStatus} onRetrySavedTopics={() => { setSavedStatus('loading'); setSavedRefresh(value => value + 1) }} contextLabel={label} includeExamQuestions={false} renderWrittenPractice={(onAvailable, onSafeToLeave) => <Lf05WrittenPracticePanel context={{client,userId,courseId:course.id}} preferredTopicId={practiceTopicId} onAvailabilityChange={onAvailable} onSafeToLeaveChange={onSafeToLeave} />} />}{sections.includes('exam-prep') && <div className="cross-section-next"><div><strong>Ready for exam-specific work?</strong><span>Paper formats, written exam questions and full simulations are inside Exam Prep.</span></div><Button onClick={() => onOpenCourseSection(course.id, 'exam-prep')}>Go to Exam Prep</Button></div>}</div>}

        {section === 'exam-prep' && <div className="paper-section-content">{focusedActivity?.activityType === 'exam-question' && focusedActivity.courseId === course.id && onCloseFocusedActivity ? <HomeFocusedActivity key={focusedActivity.id} client={client} userId={userId} task={focusedActivity} programme={[resolved]} backLabel="Exam Prep" onBack={() => { onCloseFocusedActivity(); window.location.reload() }} onFinish={() => { onCloseFocusedActivity(); window.location.reload() }} /> : <><ExamPrepSection course={course} state={state} subjectId={subject.id} subjectName={subject.name} nextExam={examDateStatus === 'ready' ? nextExam : null} saving={savingEvidence} saveError={saveError} onRecordEvidence={saveLearningEvidence} lf05Context={{client,userId,courseId:course.id}} checkpointContext={examRecoveryEnabled ? {
          client, userId, courseId: course.id, retentionDays: 14, timerPolicy: 'pause-on-interruption',
        } : undefined} /></>}</div>}

        {section === 'progress' && <div className="paper-section-content">
          <ProgressPanel client={client} userId={userId} catalogue={catalogue} memberships={memberships} states={[state]} programmeCourse={resolved} topics={topics} onAction={() => onOpenHome()} />
        </div>}
      </main>
    )
  }

  if (!moduleId) {
    return (
      <main className="dashboard screen-dashboard page-screen" aria-labelledby="course-components-title">
        <div className="breadcrumbs"><button onClick={onOpenCourses}>Courses</button><span>›</span><span>{label}</span></div>
        <header className="page-heading"><p className="eyebrow">{course.examBoardName} · specification {course.specificationCode}</p><h1 id="course-components-title">{label}</h1><p>This qualification has component-specific learning content. Choose the component you want to work on.</p></header>
        <section className="subject-list" aria-label={`${label} components`}>
          {course.modules.map((adapter) => <article className="course-card" key={adapter.manifest.id}><div><span className="tag">{paperLabel(adapter)}</span><h2>{adapter.manifest.paper.name}</h2><p>{adapter.catalogueEntry.topicCount} topics · {adapter.catalogueEntry.totalMarks} marks · {adapter.catalogueEntry.durationMinutes} minutes</p></div><Button onClick={() => onOpenModuleSection(course.id, adapter.manifest.id, 'overview')}>Open component</Button></article>)}
        </section>
      </main>
    )
  }

  const adapter = course.modules.find((item) => item.manifest.id === moduleId)
  if (!adapter) {
    return <main className="dashboard page-screen"><Status tone="warning">This component is not available within {label}.</Status><Button onClick={() => onOpenCourseSection(course.id, 'overview')}>Back to course</Button></main>
  }
  const practiceAdapter = withPreferredTopic(adapter, practiceTopicId)
  const state = createModuleLearningState(adapter, evidence, reviewedPages, course.id)
  const sections = availablePaperSections(adapter)
  const section = sections.includes(requestedSection as PaperSection) ? requestedSection as PaperSection : 'overview'
  const topics = adapter.listTopics()
  const recommendation = state.recommendation
  const recommendationTopic = state.recommendationTopic

  return (
    <main className="dashboard screen-dashboard page-screen paper-screen" aria-labelledby="component-page-title">
      <div className="breadcrumbs"><button onClick={onOpenCourses}>Courses</button><span>›</span><button onClick={() => onOpenCourseSection(course.id, 'overview')}>{label}</button><span>›</span><span>{paperLabel(adapter)}</span></div>
      <header className="page-heading paper-heading"><p className="eyebrow">{subject.name} · {course.examBoardName} · specification {course.specificationCode}</p><h1 id="component-page-title">{adapter.manifest.paper.name}</h1><p>{adapter.manifest.learnerExperience.what_is_this}</p></header>
      <nav className="course-nav" aria-label={`${adapter.manifest.paper.name} navigation`}>{sections.map((item) => <button key={item} className={section === item ? 'active' : ''} onClick={() => onOpenModuleSection(course.id, adapter.manifest.id, item)}>{sectionLabels[item]}</button>)}</nav>

      {section === 'overview' && <div className="paper-section-content"><section className="paper-recommendation"><div><p className="eyebrow">REV · {paperLabel(adapter)}</p><h2>Your next useful step</h2><p>{recommendation && recommendationTopic ? `${recommendationTopic.shortTitle} · ${activityLabel(recommendation.activity)}. ${recommendation.reason}` : 'Complete a short Practice activity and REV can use that evidence to guide the next step.'}</p></div></section><section className="home-section"><div className="section-heading"><div><p className="eyebrow">Specification areas</p><h2>{paperLabel(adapter)} topics</h2></div></div><div className="topic-list-grid">{topics.map((topic) => <article key={topic.id}><div><strong>{topic.shortTitle}</strong></div></article>)}</div></section>
      <CourseSectionSpotlights sections={sections} savedWork={savedWork.filter(item => item.courseId === course.id && item.moduleId === adapter.manifest.id)} savedStatus={savedStatus}
        reviewedCount={reviewedPages.filter(item => item.courseId === course.id && item.moduleId === adapter.manifest.id).length}
        onOpenSection={next => onOpenModuleSection(course.id, adapter.manifest.id, next)}
        onOpenSavedWork={onOpenSavedWork} onRetry={() => { setSavedStatus('loading'); setSavedRefresh(value => value + 1) }} />
      </div>}
      {section === 'learn' && <div className="paper-section-content"><LearnReadingWorkspace adapter={adapter} pageId={learnPageId} guidedRepair={guidedRepair} onOpenPage={onOpenLearnPage} onOpenPractice={onOpenPracticeTopic} onOpenRev={onOpenRev} reviewedPages={reviewedPages.filter(item => item.courseId === course.id && item.moduleId === adapter.manifest.id).map(item => item.pageId)} onMarkReviewed={(pageId, topicId) => saveReviewedPage(adapter, pageId, topicId)} /></div>}
      {section === 'practice' && <div className="paper-section-content">{focusedActivity && focusedActivity.activityType !== 'exam-question' && focusedActivity.courseId === course.id && focusedActivity.topicId === practiceTopicId && focusedActivity.adapter.manifest.id === practiceAdapter.manifest.id && onCloseFocusedActivity ? <HomeFocusedActivity key={focusedActivity.id} client={client} userId={userId} task={focusedActivity} programme={[resolved]} backLabel="Practice" onBack={() => { onCloseFocusedActivity(); window.location.reload() }} onFinish={() => { onCloseFocusedActivity(); window.location.reload() }} /> : <FocusedLearningWorkspace key={`module-practice-${practiceTopicId ?? 'default'}`} adapter={practiceAdapter} section="practice" topicProgress={topicProgressFor(state)} lastAnsweredAt={lastAnsweredByContent(state.evidence)} flashcardRatings={lastFlashcardRatings(state.evidence)} onOpenLearnPage={onOpenLearnPage} recommendation={recommendation} saving={savingEvidence} saveError={saveError} onRecordEvidence={saveLearningEvidence} checkpointContext={{ client, userId, courseId: course.id }} savedPracticeTopics={savedWork.filter(item => item.kind === 'practice' && item.courseId === course.id && item.moduleId === adapter.manifest.id && item.topicId).map(item => ({ id: item.topicId!, detail: item.detail }))} savedPracticeStatus={savedStatus} onRetrySavedTopics={() => { setSavedStatus('loading'); setSavedRefresh(value => value + 1) }} contextLabel={`${label} ${paperLabel(adapter)}`} includeExamQuestions={true} />}</div>}
      {section === 'exam-prep' && <div className="paper-section-content">{focusedActivity?.activityType === 'exam-question' && focusedActivity.courseId === course.id && onCloseFocusedActivity ? <HomeFocusedActivity key={focusedActivity.id} client={client} userId={userId} task={focusedActivity} programme={[resolved]} backLabel="Exam Prep" onBack={() => { onCloseFocusedActivity(); window.location.reload() }} onFinish={() => { onCloseFocusedActivity(); window.location.reload() }} /> : <><FocusedLearningWorkspace adapter={adapter} section="exam-prep" recommendation={recommendation?.activity === 'exam-question' ? recommendation : null} saving={savingEvidence} saveError={saveError} onRecordEvidence={saveLearningEvidence} contextLabel={`${label} ${paperLabel(adapter)}`} />{adapter.listExams().map((exam) => <section className="exam-simulator-section" aria-label={`${adapter.manifest.paper.name} simulator`} key={exam.id}><ExamSimulator exam={exam} moduleId={adapter.manifest.id} saving={savingEvidence} saveError={saveError} onRecordEvidence={saveLearningEvidence} checkpointContext={examRecoveryEnabled ? {
          client, userId, courseId: course.id, retentionDays: 14, timerPolicy: 'pause-on-interruption',
        } : undefined} /></section>)}</>}</div>}
      {section === 'progress' && <div className="paper-section-content"><ProgressPanel client={client} userId={userId} catalogue={catalogue} memberships={memberships} states={[state]} programmeCourse={resolved} topics={topics} onAction={() => onOpenHome()} /></div>}
    </main>
  )
}
