## Issue #864 — shared exam frame and visual anti-fork checks (candidate)

PR #873 production release verified at `53324979bfb934d9b47c554a746ebd216ecef47c` (run 46732273165). The remaining recommended single-question simulator still had a Home-specific card wrapper while ordinary Exam Prep used its own header. This candidate factors both through ExamPrepActivityFrame and the existing Exam Prep CSS; the selected question, marks, save and planned completion controller are unchanged. The old standalone quick-check stylesheet and old focused Home card styles are retired; shared subject chips and live booking presentation remain. The source-consumer guard fails closed if any retired styling remains referenced by the runtime. Browser tests compare actual prompt and answer-option computed styles between Home Start and normal Course Practice in light/dark, across viewport projects, including a 320px reduced-motion phone, and capture screenshots. The existing cross-surface flashcard test also captures screenshots. This is automated candidate assurance, not manual visual acceptance of every activity or account. No new educational or persistence authority is introduced; keep #864 open until CI and rendered acceptance are recorded.

## Issue #864 — remaining entry-point source audit and Overview direct Start (PR #873, production verified)

Baseline: main `eb0be0bd662f8cd9175739e0b84a5cf61c744c58`, production path-to-live verified by run [46710239713](https://github.com/lhanson-dev/revision/actions/runs/46710239713). Home, Plan and Ask REV use the canonical course-scoped activity launcher. Shared-course Overview advertised Start but routed to generic Practice/Exam Prep; this candidate passes its existing course-local recommendation to that same launcher as unscheduled fallback work, only when matching authored cards/questions or an eligible exam question exist. Otherwise the control honestly says Open. No new ranking, planned booking, evidence contract or database change.

Other live entry paths inspected: component Overview has advice text and neutral section navigation, not a promised direct Start. Learn's Practice link locates the current teaching topic and opens the existing Practice setup. Course and global Progress explicitly label their programme recommendation “Continue on Home”; the existing FI-001 projection is preserved rather than introducing another decision or changing its label. Home and Overview saved-work links resolve the authenticated active course and exact saved topic, then the canonical checkpoint owner verifies before continuation; timed mocks use their existing Exam Prep recovery controls. Do not auto-resume or alter checkpoint authority as part of styling reconciliation. Existing Practice session recovery and real-learner integration tests remain required. Source inspection is not signed-in visual acceptance: light/dark, responsive, keyboard, recovery states, and legacy CSS consumers still require rendered verification before #864 closure.

## Issue #864 — planner launch consolidation (PR #870, deployed 1 December 2026)

Home, Plan and Ask REV route supported activities directly into the active course: Learn, Practice (flashcards, quick checks and calculations), or Exam Prep (the exact eligible untimed exam question via the existing simulator). The task and its recommendation identity remain owner- and route-scoped in memory. No scoring, schema or planner selection changes. Returning from focused work refreshes the owning course section. Shared question/calculation presentation and regression coverage are part of this candidate; wider entry-point and personalised visual acceptance remain tracked by #864.

## Issue #864 — flashcard slice (PR #865, deployed 25 November 2026)

Home, Plan and Ask REV flashcard Starts route to the exact active course/component Practice topic and immediately render the shared PracticeActivityWorkspace and PracticeFlashcardView. The in-memory owner-scoped task retains exact planner card IDs, dose, evidence retry identity and explicit booking completion. Closing refreshes course evidence; reload returns to ordinary Practice rather than replaying a stale recommendation. Other focused activity types still use their prior entry points and remain open under #864. No schema changes. Exact-head CI and signed-in visual review remain required.

# Returning Student Home Implementation

**Current live state:** Issue #622 Home refinement shipped through specifically approved PR #623 (`ba33ef56bbdf5be35c25a7e9a010eb28b752c756`; merged as `b5dfdd9d0611ec46818f804b4ed33f9c455d8def`) on 13 October 2026. [Exact-head CI #38468098665](https://github.com/lhanson-dev/revision/actions/runs/38468098665) and [production deployment #38471897996](https://github.com/lhanson-dev/revision/actions/runs/38471897996), including backend readiness, smoke and path-to-live verification, passed. The earlier implementation and candidate assurance accounts below remain historical.

## Issue #622 implementation contract

Canonical route remains `/revision/app/#/home`: `app/index.html → src/main.tsx → AuthGate → FirstUseBoundary → PlannerRuntime → PlannerHomeScreen`. `src/app/App.tsx` remains compatibility, not the implementation target. GJ-01 and the global shell remain unchanged.

- Shared `todayRecommendations` and exact supported `taskForTodayRow` remain the deterministic owners. Home exposes Start plus Suggest something else and reuses `revision.home.not-now.<userId>` session storage as bounded local-day rotation state, compatible with Plan/REV. No separate dismissal or persistence mutation is added. Exhaustion shows Open Plan and never claims completed work. A true completed, rest, empty or unavailable day stays distinct.
- Today's Plan derives full-day counts/minutes/progress from the same PlanDay. Display only the first three outstanding actionable rows, retaining order; hidden unsupported commitments remain in totals and Plan. Highlight only a matching visible exact task. Later alternatives do not reorder rows.
- Exams keep the existing local-calendar calculation. `upcomingHomeExams.later` supplies two chronologically ordered mocks/officials combined; the nearest shows subject identity, stored title/date and real countdown. Edit dates retains the Plan editor. Courses retains independent Exam Prep.
- `ProgressMeasures variant="flat"` adds divided presentation without changing evidence content; default `cards` and stack consumers remain supported. `RevPresence`/`RevMark onInverse` own inverse halo treatment, with the same SVG geometry, semantic states and shared reduced motion.
- `RevSuggestionSteps` extracts the existing shared checklist renderer for both RevSuggestionCard and zero-course Home. Optional dates/time do not gate GJ-01. Zero-course Ask REV uses the same once-only submission contract. `home-v2.css` is no longer imported: HomeSetupEmpty was its last Home-layout consumer, and its two still-live RevSuggestionCard head glyph rules are relocated unchanged to the shared card stylesheet. Course/Practice/Exam Prep compact marks retain their prior geometry. The historical file is retained. Other historical/focused CSS imports remain.
- Layout uses the canonical 1100px canvas and gutters, 1100px Plan/Exams stacking and role-based typography. Standard/large Button geometry and focus remain shared; composer input focus has one owning container ring. Course buttons retain Overview and use canonical subject coverage bars.

No changes to ranking, schema, auth, routes, global navigation, learning thresholds, readiness/evidence calculations, accepted-session storage or model invocation. Course Practice symbols already have no competing live icon callsite after removal of the Home introduction; no navigation redesign is introduced.

Authority changes accompany implementation in Returning Student Home Experience, REV Guidance and Conversation Pattern and Student Lifecycle Journey Contracts. Core User Journeys was checked: it does not prescribe the removed six tiles and requires no change. Component Registry, feature documentation and assurance register record the change. No general design standard or architecture decision is needed.

Reference limitation: neither frozen `design_system_v3/Home Mockup.dc.html` nor `Home Mockup-selection9.png` exists in the checkout/issue attachments. Written Issue #622 controls the implementation; no pixel-fidelity claim. Founder comparison approval was recorded on 13 October 2026; new Home baselines use matching CI evidence documented in `audits/2026-10-13-home-622-visual-approval.md`. Exact-head CI and governed production verification are now complete for PR #623; see its final PR evidence and approved visual-baseline provenance. The dated pre-merge refinement audit remains historically accurate and must not be presented as a post-release report.

## Historical implementation and release record (before Issue #622)


**Status:** FI-023 Home v3 Live — verified production deployment after PR #601  
**Updated:** 2026-10-13  
**Normative authority:** `10-product-governance/Returning Student Home Experience.md` v1.3 (Founder approved, integrated through PR #595), `20-brand-and-experience/Learner Design System.md` v1.0, `20-brand-and-experience/REV Guidance and Conversation Pattern.md` v2.1, `40-evidence-and-trust/Claims and Progress Governance.md` and existing global navigation/Plan authority.

## Route, current-state boundary and entry

**Canonical signed-in target:** `/revision/app/#/home` in the GitHub Pages deployment.  
**Owner:** `app/index.html → src/main.tsx → AuthGate → FirstUseBoundary → PlannerRuntime → PlannerHomeScreen`.

FI-023 changed only that runtime's Home composition and bounded route handoffs. Historical `src/app/App.tsx` is not a second signed-in Home and remains an unrelated compatibility surface. There is no new route to a second Home, no second shell, no database migration, and no new model/inference API.

**Before FI-023:** `PlannerHomeScreen` rendered a separate welcome row, shared `RevSuggestionCard`, subject tiles, and an aside with next-exam/Plan summary, rather than the approved v3 hierarchy. Its setup/evidence `Promise.all` failed the whole Home when either dependency failed.

**Live FI-023 implementation:** `src/app/PlannerHomeScreen.tsx` composes exactly five areas:
1. REV hero, one next useful action and full-width Ask REV input;
2. Today's Plan and Your Exams (side by side desktop, stacked below 1160px);
3. Your Progress using the shared three measures;
4. Your Courses (saved-course Overview links);
5. quiet Learn, Practice, Exam Prep, Plan, Progress and Courses introductions with eligible-course selection.

The existing GJ-01/first-use gate remains ahead of Home. Accounts with no active courses retain `HomeSetupEmpty`, rather than a fabricated empty dashboard. Home on all tiers preserves the same substantive Free capability.

## Trusted data ownership

- **REV recommendation:** `todayRecommendations` selects from the shared PlanDay: accepted commitments first (creation timestamp then stable session ID), then the existing deterministic derived order. Home, Plan Up next and contextual REV use this same selection. The fixed 14/7-day selector is retired; `rankSuggestions` remains only a Progress compatibility adapter to the shared unscheduled fallback. No model calculates priority.
- **Today:** `home-v3-model.ts` calls the same `createPlanDayBuilder` from `plan-model.ts` used by Plan, with the planner's `schedule`, accepted `PlannedSession` records, availability and locally dated assessments. Completed means only `PlannedSession.status === 'done'`. `homeTaskMatchesPlanRow` requires an exact course/topic/activity for derived tasks, or the exact original REV recommendation ID for accepted sessions whose stored activity type is coarser than flashcards/quick-check.
- **Start actions:** current `home-task.ts` and `HomeFocusedActivity` remain the source for REV focused work. A Home exam-question recommendation now resolves an existing, unrestricted single question in the student's exact active course and recommended topic through `resolveHomeExamQuestion`, then opens `HomeFocusedActivity → ExamSimulator` directly in untimed, one-question mode. The launcher selects a real module, exam and question ID; it never invents paper ownership or redirects to a generic Exam Prep page. Missing or restricted content produces a recoverable unavailable message and Back to Home, without an evidence write. The existing `ExamSimulator` owns written answer, marking guidance and self-assessed AO marks; evidence persists only after explicit Record this result. A stable ID is reused for failed-save retries, and submission is guarded while saving. Full timed mocks remain exclusive to normal Exam Prep navigation. Accepted Learn sessions retain topic navigation; supported Practice/Exam Prep rows reuse the focused launcher. Legacy accepted sessions have broad activity identity; their first supported exact asset is resolved deterministically rather than claiming an exact question was stored. A saved course never leads to a removed/out-of-programme course.
- **Exams:** `RevisionAssessment.assessmentType` distinguishes `mock` from `public_exam`; Home shows stored titles and real local calendar-day distances for active saved courses. The existing `PlanScreen` owns adding/removing dates through its Manage Exams overlay, now addressable by `planRoute({intent:'manage-exams'})`. No duplicate Home date editor or extra `paper` column exists.
- **Progress:** `progressMeasuresFor`, `readinessAcross` and `ProgressMeasures` are reused exactly as on learner-wide Progress; no blended percentage or predicted grade. Course tiles reuse saved programme identity and `buildCourseTiles`.
- **Ask REV:** Home submits the typed question once using `PlannerRuntime.openRev(draft, true)` and a one-shot `PlannerRevScreen` handoff after current context has loaded. It uses the existing contextual panel and safeguards. There is no second inline answer-preview system or new token spend per Home render.
- **Failures:** learning evidence, planner setup and accepted sessions load independently with section-specific retry. An unavailable accepted-session store does not invent an empty or completed day; the rest of Home is still accessible. A missing course uses the governed first-use recovery.

## Visual implementation ownership

All user-facing layout additions are in `src/app/home-v3.css`, imported by `src/main.tsx` after the current shared learner shell, with canonical semantic surface, action, type, radius, focus and subject tokens. `RevMark` delegates to the one `RevPresence` Living E; Home scopes only size and bloom, not an additional icon drawing. The shared `Button`, `ProgressMeasures`, `SubjectBadge`, `HueProgressBar` and `Icon` are reused. `book` and `paper` are newly registered shared glyphs.

The main layout follows approved breakpoints: >1160 desktop, 961–1160 laptop, 621–960 tablet, ≤620 phone, including a 320px minimum. Phone hero gives the Living E a 100px presence (84px ≤360), so the next useful action appears promptly. Light/Dark and reduced motion retain central ownership. Old `home-v2.css` is temporarily imported because GJ-01-compatible `HomeSetupEmpty` uses its setup selectors. Historical `returning-home.css` and `returning-home-fidelity.css` also contain styling used by existing focused/compatibility renderers; do not blindly remove them in this feature slice. Retire only proven orphaned owners in a later reconciled cleanup.

## Assurance and verified production release

**Implementation and assurance (12 October 2026):** PR #601's final exact head `e517b420ee3920df0797f2bc5376ccebb8a6aece` passed Revision CI #38251769839 with successful security/secret scan, TypeScript, lint, unit, production build, database/RLS and protected-service checks, responsive learner browser tests and Home Light/Dark visual baselines. The four phone/desktop Home screenshot hashes were separately approved by the Founder on 12 October 2026 and re-pinned from CI #38214052147 (retained artifact `11732295608`); no other surface hashes were repinned.

**Governed merge:** The Founder explicitly approved merge of PR #601. The exact-head machine-readable approval comment and `revision/founder-approval = success` were independently verified immediately before merge. PR #601 merged as `b405f52b21e61517e4ff16786b2513d93aef617b`.

**Production path-to-live:** GitHub Actions deployment #38254172559 for that exact merge commit completed **success**, including release lineage, production backend readiness, Pages build/deploy, canonical React-app and legacy-retirement production smoke, and publish of durable `revision/path-to-live = success`. The verified canonical learner route is `/revision/app/#/home` on the governed Pages deployment. This supports **FI-023 Live**, not merely merged or staged.

**Boundaries of evidence:** Production smoke proves the deployed canonical application and release checks, rather than individual personalised account journeys in production. The critical real-data boundaries, keyboard/responsive learner routes, one-submit contextual Ask REV and Plan persistence were tested using controlled unit/integration/browser fixtures. Continue ordinary monitoring and optional usability checks with real testers; do not claim direct production-user sign-off.

**Remaining non-blocking cleanup:** `home-v2.css` is retained because `HomeSetupEmpty` still uses its setup selectors. Historical `returning-home*.css` is retained for other consumers; removing either without independent reference checks could break unrelated surfaces. No new educational claims, score calculation or database schema is introduced by FI-023.

## Documentation impact

The Founder-approved Home v1.3 normative contract is unchanged. This file now records the verified Live implementation, alongside matching updates to `docs/features/home.md`, `docs/technical/Learner Design System Implementation Reconciliation.md`, the FI-023 feature-backlog entry and `90-governance-registers/Assurance Coverage Register.md`. The release follow-up is documentation-only: no learner code, historical prototype, earlier CI result, old decision or image evidence is rewritten.

## Focused exam-question Start correction (proposed PR, 13 October 2026)

- Scope: defect correction only; Home v3 layout, planner ranking, full-paper simulator entry and existing flashcard/quick-check starts are unchanged.
- Canonical path: `/revision/app/#/home → PlannerRuntime → PlannerHomeScreen → HomeFocusedActivity → ExamSimulator(autoStart='untimed', preferredQuestionId)`. No new route, database table or duplicated exam-marking workflow is required.
- Eligibility: the exact saved course and recommended topic must match a published `available` module. `listExams()` supplies real exams/questions. `restrictedPilot` exams are not eligible. All eligible papers within that one course may be considered for a shared syllabus; the first eligible paper's multi-mark question is preferred where available, otherwise the first matching published question. This is not a claim of unique paper/topic ownership or a new planner priority.
- Unsupported topics/courses render an honest unavailable state with Back to Home. Existing normal Exam Prep navigation remains available independently; a course-level landing is not counted as successful direct Start.
- Evidence: opening/closing is not completion. The student writes an answer, opens guidance, self-assesses AO marks and explicitly records. The existing `recordLearningEvidence` path and confidence constraints are reused, with a stable evidence ID across retries. After a saved exam result, returning to Home reloads the evidence and next recommendation; leaving an unsaved answer does not claim completion. The simulator does not launch a timed mock from this focused entry.
- Browser reload currently returns to Home rather than resuming an unsaved draft, consistent with the pre-existing transient Home-focused activity. Durable interrupted answer drafts remain outside this bounded fix.
- Assurance: `src/app/home-exam-question.test.ts` checks the exact saved-course/topic/module/question mapping and cross-course/restricted cases. `src/app/home-focused-exam.test.ts` covers focused rendering and the recoverable unsupported state. `tests/e2e/returning-home.spec.ts` now tests the complete exam-question Start → written response → guidance → AO self-mark → one evidence record → Home return path across the responsive browser projects, alongside its existing quick-check baseline. Exact-head CI results remain a merge prerequisite.
- Documentation impact: no normative authority or route specification changes; the previous WP2 audit is left unmodified. Assurance register must not be upgraded until exact-head evidence is green.

## FI-001 R1b integrated candidate — 13 October 2026

The lead hero promotes exactly the next actionable Today entry, including accepted commitments. Exact recommendation/session ID is required for the plan tag and highlighted row. Done/skipped rows cannot lead. Not now and Suggest something else advance through eligible same-day entries and retain exclusions in per-user browser session storage for the local day. They do not complete/delete commitments, and exhaustion has no automatic wrap or fallback obligation. Local midnight refreshes date-dependent owners using `useLocalDay`, including DST.

Home and REV load the same bounded 60-day accepted-session context as Plan. Partial setup/evidence/session errors withhold the hero, rather than treating unknown commitments as spare capacity. Missing dates or availability alone permits supported unscheduled work ranked by the existing engine; Home omits a timed/capacity claim and labels it Not on a plan yet. Real rest/completed/empty days do not receive that fallback. Independent navigation remains available.

Exact exam-target identity travels from candidate to planner item to HomeTask to the existing #612 resolver. The resolver must match module, exam and question when identity is supplied, so it cannot substitute another paper. Unrestricted published assets and existing paper/option scope are prerequisites. R1b does not add new option storage or AO coverage claims.

Assurance: `today-recommendations.test.ts` and `tests/e2e/planner-r1b.spec.ts`; final commands/results and the R1 matrix are recorded in the #617 review handoff. This is a draft candidate, not deployment evidence.

## #617 independent-review correction candidate — 13 October 2026

Accepted Learn Start resolves a real page in the promised topic and uses the shared canonical `learnPageId` route, retaining course/component context. Missing/ambiguous Learn content withholds exact promotion. Accepted Exam Prep without exact identity no longer chooses an arbitrary first question; the commitment remains and a Start request explains the limitation. Known keys require unique, unrestricted assets and a future matching verified paper scope.

Browser fixtures now provide reliable accepted-session reads where they expect useful Home content. A missing sessions table explicitly asserts no hero Start/alternatives plus an unavailable Plan explanation. Booking unscheduled work does not require the Home topic to change independently of Today's Plan. No useful assurance was deleted. Four visual hash assertions remain unresolved; paired local main/candidate review captures document expected unscheduled-copy changes without repinning.


## P1 #647 — REV focused-study duration and completion correction (candidate)

The canonical Home/Ask REV direct Start now offers a bounded sequence of actual published topic questions or flashcards rather than ending after the first. `focused-activity-dose.ts` uses a content-bounded estimate shared with planner and fallback recommendations; a topic with one MCQ is approximately two minutes rather than a fictional twenty. Current Business 7132 topics have five published MCQs and are offered as approximately eight-minute sequences. These minutes describe estimated workload, not observed study time or an optimal dose.

Each saved response creates distinct scoped evidence with stable retry identity. Unfinished sessions retain partial evidence but do not claim the full activity is complete. Home's focused start carries an explicit-completion marker to prevent the evidence reconciler from equating the first answer with session completion. The focused launcher attempts a `completed` planner event after the last item; on failure it displays an explicit Plan synchronisation warning. Existing accepted time commitments remain unchanged, and the focused screen discloses any difference from the supported activity estimate.

Candidate tests: `focused-activity-dose.test.ts`, `planner-model.test.ts` and `returning-home.spec.ts` partial/full five-question journeys. Status: **not yet CI-verified, not Live and not accepted for real-student testing**. Normal scored Practice, unscored Learn checks and paper-based exam marking are kept separate. Full treatment of interrupted/reopened focused sessions, accepted-time reconciliation and real Psychology content remains an educational acceptance gap.

### CI follow-up for P1 #647 (20 October 2026)

At candidate head `75bddaa6`, 1,413 unit tests, typecheck, lint and build passed, as did isolated database/RLS assurance. Full responsive-browser acceptance did **not** pass: two stale browser assertions used a prior one-P1 register count and an ambiguously multi-match Plan row selector; a Plan weekly summary expected fixed 20-minute task sizes. Candidate tests were corrected without loosening educational, accessibility or safety semantics. The desktop Plan visual-baseline digest also changed with the now-truthful planned duration; it must remain unapproved until the Founder reviews the actual baseline change. No snapshot has been silently rewritten. Exact-head CI must be repeated for the new commit.


## P1 #647 accepted-session follow-up — in review (20 October 2026)

Canonical learner surface remains `/revision/app/#/home`, `#/plan` and `#/rev`, all launching the shared `HomeFocusedActivity`. Completing the bounded question/card sequence **does not automatically mark a longer student-accepted `learner_planned_sessions` booking done** or imply that its advertised minutes were studied. Once the sequence is finished, the student can optionally confirm **I've finished my planned session**; only this explicit statement invokes existing `setPlannedSessionStatus(..., 'done')`, with a durable response and recoverable failed-save state. Returning to the plan without confirming keeps the booking intact; question/card learning evidence is independently persisted. Derived (non-booked) recommendations still use their own explicit finished-activity event after the last saved item.

Home, Plan and REV now all mark newly started derived focused activities as requiring explicit completion; the reconciliation fallback also refuses to infer whole quick-check/flashcard completion from a lone answer in earlier unmarked start events. The cross-surface browser assurance in `tests/e2e/planner-r1b.spec.ts` covers Home, Plan and REV booked starts, consent-only completion, and save-failure retry. This is not a claim that estimated minutes measure elapsed time. The original booking retains its duration until the student explicitly changes it in Plan; alternative further work and interruption/resumption remain separate educational acceptance considerations. CI results from before this commit do not certify the changes.


### Home booking duration is not an activity duration (P1 #647)

An accepted 30-minute Plan commitment continues to display its **30 minutes booked**, but the Home hero now separately identifies the actual supported focused work as **about eight minutes** when only five Business questions are available. Its direct Start label uses the supported activity estimate, not the untouched booking duration. The shared estimate helper is used by the focused activity itself, so the entrance and actual session do not make conflicting promises. The committed duration is never rewritten as evidence of elapsed time. The existing Home visual contract remains a deliberate visual-approval gate if the revised wording changes approved pixels; no unreviewed baseline is silently repinned.

### Desktop Plan interface fixture — CI correction (20 October 2026)

At exact head `6fc3e679`, all four new booked-session Home/Plan/REV browser journeys, 1,413 units, database/RLS and three other browser job shards passed. One desktop Plan interface test was the only failing job, with `.pln-summary` and `.pln-month` absent after a configured-plan navigation. The fixture did not define the `learner_planned_sessions` read that now gates capacity-aware summaries; unverified accepted-session data must never be assumed empty. The fixture now explicitly returns an empty verified booked-session array on GET and fails closed for unexpected writes. This is a test-fixture correction, not an instruction to make production ignore booking-load failures. CI verification of this correction remains pending.

### Real Psychology and interrupted-work browser evidence (P1 #647 candidate)

The browser suite now opens canonical Home with the published AQA 7182 Psychology course, verifies that REV offers more than one question, records two distinct course-scoped Psychology MCQ responses, and checks the activity cannot falsely finish early. A separate interrupted-work browser case saves one Business response, exits, reloads and re-enters without claiming completion or silently generating a second saved response. Re-entry currently restarts the question sequence; this is not resumable progress, and educational acceptance must evaluate whether that limitation is suitable for the controlled pilot. These candidate assertions require exact-head CI before claiming proof.

### Integration into FI-001 PR #637 — candidate 20 October 2026

This prior technical account tracks the separate #648 correction and its adaptation into draft PR #637. The shared focused launcher now offers bounded published Practice/flashcard sequences while retaining programme-first Learn and paper-specific decisions. A student's reserved time and supported practice estimate are separately explained and evidence/session completion remain distinct. The isolated #648 green run is **not proof** of the integrated PR #637 head. True resume-from-interruption remains unimplemented; reassess its acceptability for a controlled pilot rather than claiming restart is resumption. Document change is implementation alignment only; no new product authority is approved.

## Integrated approved Home Quick Check v2 visual refresh (#650)

The current main's focused question renderer, keyboard/focus interactions, retained answer feedback and summary have been incorporated with their own unit/browser tests. `HomeFocusedActivity` continues to own scored evidence, bounded session completion, retries and independent booked-session confirmation. Programme-first scored Practice wording remains distinct from any externally assured marks. No assessment content or educational authority is promoted by this visual merge. Fresh exact-head CI and controlled-pilot gate verification are mandatory.

## 25 October 2026 — learner Home pilot-notice removal (candidate)

The learner Home no longer displays the generic `Planner pilot: recommendations are being evaluated. Original exam simulations are not included.` banner. It conveyed an internal evaluation status ahead of the Home's primary REV action, while the actual restrictions are controlled in other routes and services. This is a presentation-only change to `PlannerHomeScreen`; it does **not** change FI-001 eligibility, original-question/Exam Prep restrictions, REC-10 account eligibility, evidence semantics, database policy or any course asset. The Home browser regression explicitly checks that the banner is absent. Exact-head CI, Founder approval and deployment verification remain necessary before saying the banner is removed from production.

The wider feature-access gap is already tracked as [Issue #665](https://github.com/lhanson-dev/revision/issues/665): newly signed-in ordinary private testers should receive a complete released feature set without per-feature claim provisioning, but this must first be reconciled with the active admission, owner-RLS and child-data rules via a separate governed decision and code change. Public launch assurance remains separately tracked in [Issue #663](https://github.com/lhanson-dev/revision/issues/663). No change to normative Home authority is required for deleting this internal-status banner; no historical assurance result is rewritten.

## #647 follow-up — focused session save integrity and realistic available time (31 October 2026)

**Governed candidate; not merged or live.** The published learner route remains `/revision/app/` → authenticated Home/Plan/Ask REV direct Start → `HomeFocusedActivity`; the canonical `HomeQuickCheck` renderer and `home-task.ts` supported-work estimate are reused. This is a focused correction to the already-live multi-question/card functionality, **not** a second Practice engine or a change to planner priorities.

After the first submitted answer/rating enters an uncertain network write, the original MCQ option or flashcard rating is fixed for idempotent retry. The learner sees a brief retry explanation and cannot submit a different value against the same saved evidence ID. On the next successfully saved question or card, the lock resets. The keyboard path now sends an attempted Enter to the retry-completion action (or lets the focused native button handle Enter) rather than advancing beyond the final question while a separate Plan completion write is pending. A booked session remains separate from completing a bounded content check.

When saved retrieval identities contain no-longer-published flashcards, the launch duration now uses **actual resolved authored cards**, not the count of stale IDs. A one-card activity remains a two-minute estimate, never a fictitious longer session. Estimates are supported content envelopes, not measured study time.

Regression: `src/app/home-quick-check.test.tsx` covers locked MCQ selection; `src/app/plan-retrieval-inventory.test.ts` uses the current real AQA course to check stale IDs and supported duration; `tests/e2e/returning-home.spec.ts` exercises Psychology evidence-save retry, unchanged evidence payload and keyboard selection freeze. Automated suite, current-main integration, actual enrolled student acceptance and the broader #647 duration/capacity contract remain separate gates.

**Documentation impact:** no change to normative planning, claims, saved-work or grading rules. This technical note, the planner implementation note and DEF-2026-010 current-state register accompany the code in the same PR. Historical dated observations remain intact.
