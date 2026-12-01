# Adaptive Revision Planning

> **Authority relationship (Founder-approved PR #609, merged 13 October 2026):** FI-001 owns one programme-wide deterministic planning priority; `20-brand-and-experience/REV Guidance and Conversation Pattern.md` owns how REV presents, explains and negotiates that priority, including Not now / Suggest something else. The legacy fixed 14-day / 7-day suggestion ordering was superseded by this programme-aware policy in PR #609.

**Status:** v0.7 Founder-approved Today's Plan clarification, merged in PR #619 on 13 October 2026; v0.6 is the historical preceding version  
**Owner:** Product  
**Purpose:** Define the governed product behaviour for Revision's adaptive revision planner and its relationship with REV, Home, Progress, Courses and learner choice.  
**Source decision:** FI-001 Intelligent Exam Calendar / Adaptive Revision Planner. Founder-approved product direction captured 2026-08-19. FI-020 learner-course programme context approved Ready 2026-08-22. Plan experience refresh approved 2026-09-27. Plan task rationale presentation refinement approved 2026-09-29.  
**Authority relationship:** This is the specific product authority for adaptive planning. Global navigation mechanics are governed more specifically by `Global Learner Navigation.md`; this document remains authoritative for planner behaviour and the way REV explains and negotiates the plan.

## Product outcome

Revision should turn assessment dates, realistic available time, the learner's active saved courses and evolving learning evidence into a continuously adapting revision programme.

The learner should normally be able to answer:

- What matters most today?
- Why is Revision recommending it?
- What does the wider plan currently look like?
- What happens if I choose something different?
- How am I doing across my active courses?

The plan is Revision's current best forecast, not a fixed timetable or a debt ledger.

## Core operating principle

> **Revision recommends clearly. The student chooses freely. Revision listens, explains and recalculates from reality.**

The product should remove planning burden without removing learner agency.

## 1. Inputs

Planning may use, where known and relevant:

- the learner's active saved course set, including subject, qualification, specification and assessment scope;
- assessment date and relative importance;
- realistic recurring availability for each day of the week;
- individual availability exceptions;
- specification coverage;
- understanding/mastery evidence;
- exam-readiness evidence;
- evidence confidence and consistency;
- recent revision activity and reliable completion evidence;
- meaningful self-reported external revision;
- the learner's deliberate short-term priorities; and
- competing needs across other active courses and assessments.

At learner-wide scope, the planner must not treat every published catalogue course as part of the learner's programme. FI-020 course membership is programme context, not learning evidence.

A learner must not be forced through a large diagnostic before the planner can become useful. Revision may begin with incomplete evidence, say when its picture is limited, and personalise progressively as stronger evidence is created.

## 2. Assessment setup

Assessment setup should stay simple and should exploit information Revision already knows.

- Public examinations should use known course/specification and paper/component structure where authoritative data exists, so the learner normally supplies the missing date rather than retyping known exam identity.
- Mocks should normally support broad course, paper or component scope.
- Topic tests should begin with a small number of high-level course areas and progressively disclose deeper topic selection only when useful.
- The learner must be able to add, edit and remove assessments from a bounded **Manage exams** experience without turning the main Plan surface into a permanent setup form.

The learner should not have to select from an unnecessarily long syllabus list or repeatedly enter information Revision already holds merely to add an assessment.

**Student first use:** Once one exact supported course has been saved, the learner may optionally enter any known public exam-paper dates during onboarding, **before and without** completing a starting check. Unknown dates are left blank; skipping dates must not delay first useful revision, and saving dates must not create educational evidence or require any diagnostic signal. Plan → Manage exams remains the later edit/add/remove route. The specialist lifecycle contract and `Core User Journeys.md` own onboarding order.

## 3. Availability

Revision asks for **realistically available revision time**, not aspirational study hours.

The default recurring model should support separate normal availability for:

- Monday;
- Tuesday;
- Wednesday;
- Thursday;
- Friday;
- Saturday; and
- Sunday.

It should also support date-specific exceptions where normal availability does not apply.

The learner should be able to edit this recurring weekly pattern from **Plan settings**. During missing-plan setup **in Plan**, the same weekly pattern may be shown directly because it is required to build a realistic plan. **Do not ask for weekly study availability during initial Student onboarding before the first completed useful revision activity and its feedback.** After first value, students can add realistic Monday–Sunday time through Plan when ready; a missing availability profile must not block Home access or further supported revision. A full capacity-aware plan may remain incomplete and should be described truthfully until the learner adds time.

Availability is capacity, not a target or proof of study. Revision must not shame a learner for entering low availability or treat entered time as learning evidence.

The default plan is a flexible workload for a day, not an exact clock-based timetable. Exact scheduling may be introduced later as an optional mode if evidence shows it is useful.

## 4. Deterministic and explainable planner intelligence

The underlying planner should use deterministic, testable product logic. A large language model must not be the authority that calculates the learner's priority order or daily schedule.

Exact weighting and thresholds are evidence and implementation questions, but the system may consider:

- assessment proximity and importance;
- specification coverage;
- evidence-backed weakness or strength;
- exam readiness;
- evidence confidence;
- remaining useful workload;
- realistic remaining capacity;
- recent activity and actual learner choices; and
- competing active-course priorities.

Internal weighting must not be presented as false-precision learner scores.

### Evidence-led, whole-programme planning requirements

The planner should maintain **one coherent programme** from today through the learner's **last known future assessment or public exam paper**, with no arbitrary 60-day programme cutoff. A programme must not be confused with a frozen calendar of daily tasks. Precision declines with distance:

1. **Programme horizon:** all relevant known exam dates, course/paper-specific scope, broad preparation phases, coverage and skill opportunities, coarse feasibility and retrieval/checkpoint milestones until the final known paper.
2. **Rolling weekly priorities:** transparent, capacity-aware allocation across the learner's active courses, relevant papers, important gaps and reassessment needs. A course cannot be silently starved merely because many separate candidates in another course have marginally higher scores.
3. **Near-term forecast:** concrete, supported and feasible activity recommendations for a bounded future window (7–14 days is a starting design hypothesis, not a scientifically validated optimum).
4. **Today:** one most-useful supported task, appropriately sized for the learner's current context, drawn from the same recommendation authority used by the Plan and REV. **Where Today's Plan has actionable work, REV's lead next-task recommendation must be the next actionable entry in that same plan, not a different candidate independently ranked by Home.** An accepted commitment remains a student choice; do not misrepresent a derived task as accepted.

Known exam dates remain optional and can be entered during onboarding without a starting check. Without exam dates, Revision should suggest useful learning, supported retrieval or evidence-building based on known active courses; no invented countdown, artificial assessment or unsupported promise of a plan through an unknown final exam. Without a recurring availability profile, a useful immediate task must remain possible, but an invented capacity-aware calendar must not be shown.

**Scheduling hard constraints:** no endorsed paper-specific revision after the exam it serves, including on the exam date if its start time is unknown; no activity for inactive learner courses, unselected course options or unsupported assessment scope; no day over its known available time; no invalid or absent learning assets; no duplicate shared-course obligation manufactured separately for every paper. Shared knowledge and paper-specific exam-response skills are distinct. Preserve legitimate student-chosen sessions as explicit commitments without converting automatically generated suggestions into mandatory task debt. A further-out programme must not require loading many months of individually accepted sessions into Plan upfront.

**Research-informed opportunity selection:** use the Course Learning Blueprint and governed evidence to distinguish initial acquisition, independent retrieval, delayed revisit, uncertainty check, misconception repair/retest and authentic exam-demand practice. Retrieval and distribution across time should normally be preferred where educationally suitable. Mixed or interleaved practice is appropriate when discrimination/strategy selection is itself useful and initial learning is sufficient; **do not** require multiple subjects per day or treat arbitrary switching as proven learning gain. Protect uninterrupted work for complex reasoning and timed assessments.

**Cross-course balancing:** optimise plausible preparation across the overall programme, not independent one-topic scores. Consider verified weakness, evidence uncertainty and age, course/paper relevance, assessment proximity, competing dates, realistic capacity, minimum feasible opportunities across subjects and bounded learner preferences. Do not impose equal course ratios or scientifically 'optimal' session minutes. If capacity genuinely cannot cover meaningful remaining work, expose the trade-offs calmly and select attainable high-value activity, not an impossible completion promise.

**Knowledge checkpoints and adaptation:** the programme may identify opportunities for targeted retests, mixed-topic retrieval, broadly sampled knowledge checks and authentic exam-style assessments. Trigger consideration from meaningful evidence gaps, conflict, breadth/recency uncertainty, repaired errors, exam demand and preparation milestones — not an arbitrary fixed 'test every N days'. A sampled result never proves whole-course mastery. Only scope-appropriate, assured, valid assessment evidence updates understanding/readiness through the existing governed evidence engine; the planner must not invent its own mastery/forgetting formula. Old evidence alone may prompt reassessment or reduced *confidence*; it is not proof of actual learning deterioration. FI-006 remains the low-strength initial starting check only. FI-009/010/011/012 keep their own feature lifecycle and require explicit readiness approval for new material implementations.

**Rule versioning and verification:** deterministic decisions must carry traceable, truthful reasons and stable repeatable inputs/configuration. Exact weights, caps, revisit intervals, task sizes, daily subject combinations and checkpoint selection thresholds require simulated-journey evaluation and later student feedback. Functional assurance must test deadline eligibility on the scheduled day, shared-paper scope, multi-course non-neglect, >60-day programme horizon, varied/zero capacity, exam-date changes, contradictory/positive checks, unknown dates, missed work and Home/Plan/REV agreement. Educational-outcome efficacy requires separate product-specific evidence; no study effect size is a claimed Revision result.

**Implementation boundary:** approval of this behaviour is not proof that every stage of FI-001 is implemented or assured, and does not promote FI-009/010/011/012 to Ready. Preserve the Feature Definition and Measurement Workflow and Founder Definition-of-Ready gate before production implementation.

REV interprets and explains material decisions in natural language. It does not replace the planner calculation.

### Programme-first preparation decision contract (15 October 2026 amendment)

**The planner must optimise the student's preparation journey, not merely selection of the next activity.** "Exam-backwards" means first establishing the knowledge, skills and assessment demands of the learner's exact active course and applicable paper(s); then reconciling those demands against scoped learning evidence and uncertain/unassessed work; then distributing credible opportunities over the actual time remaining. Only then are the near-term objectives translated into eligible concrete activities. A high activity score cannot on its own justify a topic's place in a distant week.

The one programme must explicitly represent, at a level justified by available data:

1. **Preparation obligations:** stable, non-duplicated course-level knowledge/skill requirements and paper-specific response demands; exact applicable syllabus and option scope; prerequisite and demand relationships where governed metadata support them; and which obligations are unassessed or unsupported.
2. **Evidence and educational treatment:** observed capability and confidence **separately** from coverage, no-evidence and exam-readiness; opportunities for initial explanation, scaffolded application, independent retrieval, misconception repair, wider knowledge sampling and authentic exam-demand practice as appropriate. Only validated evidence-engine outputs may define mastery/readiness.
3. **Whole-horizon strategy:** each paper's last eligible preparation day; remaining weekly capacity after known commitments and exceptions where reliably known; coarse workload/feasibility, preparation phases and opportunities for consolidation/checking; cross-course conflicts and omissions explained honestly. Unknown dates or availability require truthful partial plans.
4. **Committed weekly objectives:** named knowledge/skill *outcomes* and educational purpose, intended treatment and relationship to an exam or evidence gap, with a defensible workload envelope. Distant work may remain provisional but cannot consist only of course names, random topic rotations or a raw topic count.
5. **Executable near-term work:** a supported, realistically sized and eligible task drawn from the selected weekly objective, with exact Start, reason, and a truthful outcome when the required treatment has no assured asset.
6. **Revision and explanation:** changes propagate from dated exams, available time, actual learner choices and validated evidence into a versioned strategy, weekly objectives, Day, Home and REV. Explain meaningful trade-offs and protect genuine accepted commitments. Missed suggestions create no backlog debt.

**Decision ownership:** one domain planning authority must emit both the programme and near-term recommendations. A read-only display projection can help render distant periods, but must not secretly become a second independently prioritised plan. Day, Week, Month, Home and REV are views/consumers of the same planning decision and version. This does not confer educational-evidence authority on the planner or grant production approval for a replacement algorithm.

**Acceptance standard:** before declaring intelligent planning complete, evaluate real-content student journeys against clear counterfactual baselines, educationally defensible priority ordering, deadline/asset/capacity safety, unexplained neglect, coherent sequencing, justified revisits and learner comprehension. "Several different topics appeared across several weeks", "the final exam is visible" and passing CI alone are insufficient. No arbitrary weekly topic quota, universal subject rotation, predicted grades, universal recall interval or unsupported checkpoint is authorised.

**Lifecycle boundary:** the prior bounded R2 Ready approval explicitly excludes R3 cross-course optimisation and FI-009/010/011/012 enhancements. This amendment clarifies *intended product behaviour*, not permission to implement excluded capabilities. Any material unified-programme implementation beyond the approved R2 scope requires a newly recorded complete Definition of Ready and explicit Founder authorisation. Existing published/planned work remains historical fact until replaced through a governed release.

### FI-001 Gate B — existing-asset skill evidence, repair and paper-feasibility scope (Founder approval pending)

**Founder-approved bounded authority amendment (29 October 2026), effective upon merger of PR #711.** Human Ready/PR approval recorded at [PR #711](https://github.com/lhanson-dev/revision/pull/711#issuecomment-6505412020). See `10-product-governance/backlog/FI-001 Gate B Evidence-Led Learner Loop Readiness Analysis.md`, #694 and #703.

The single FI-001 programme should use valid, versioned course/paper/option-specific assessment evidence at the *independently assessed skill or requirement* level where published content genuinely supports it. A topic result or a tagged multi-skill prompt does not automatically prove every subordinate requirement; incorrect/confident, correct/guessed, self-rated recall, unscored learning and independently scored exam-skill work retain distinct evidence meanings. Missing mapping or unassured assessment leaves the requirement unknown or unsupported, not mastered.

Within the **bounded existing-authored-content-only** portions of FI-009, FI-010 and FI-011, offer purposeful retrieval, targeted weak-area check, relevant repair explanation and a different valid recheck when eligible assets and learner evidence justify them. Never invent a question, repeat a coached response as independent proof, prescribe universal intervals or assume that aged evidence proves forgetting. New content generation, assisted written marking and the FI-012 special exam-soon mode are excluded from this authorisation.

Plan, Home and REV must consume **the same versioned programme decision**. Dated executable activities remain a rolling ~14-day projection of sound supported treatments; the whole programme keeps paper-specific demand coverage, bounded remaining-effort estimates where sources support them, explicit unquantifiable gaps and real remaining capacity through each known paper. Shortage communication must distinguish defensible insufficiency, possible feasibility and cannot assess; never infer completion or make attainment predictions from the finite activity inventory. Unavailable content is a transparent supply gap, not fictitious bookings or compulsory repetition.

Within this Founder-approved Ready boundary, governed implementation may develop these behaviours in B1 evidence → B2 repair/recheck → B3 through-exam feasibility → B4 real learner acceptance slices after PR #711 has merged into approved main. The implementation requires same-PR technical docs, educational/evidence assurance, browser/RLS proof and individual Founder-approved merges; green CI or a fuller calendar alone is not evidence that the product outcome is complete.

### Learner-facing explanation of the adaptive plan

Home and Plan should make the adaptive nature of the plan understandable in plain English without exposing proprietary weighting, thresholds or implementation detail.

Plan should include a concise explanation using language equivalent to:

> **Your plan adapts as you go.** Revision uses your exam dates, the time you realistically have available and evidence from how you're getting on to decide what is most useful to work on. As you revise and Revision gets stronger evidence about where you're strong and where you need more work, your plan updates automatically to make the best use of the time you have.

A progressively disclosed explanation may say that Revision considers factors such as exam proximity, what the assessment covers, demonstrated learning/performance evidence, areas that are already strong, competing subject priorities and available time.

Do not claim that Revision learns educational truth from every click, page view or minute spent. Passive behaviour may be planning context, but demonstrated learning evidence remains governed separately.

The product should communicate the intended benefit as helping the learner make the best use of the time available and improve their preparation, not as guaranteeing a grade or outcome.

## 5. Recommendations must be understandable

A recommendation should have one or more human-understandable reasons. Appropriate reasons include:

- little or weak evidence for an important area;
- recent or repeated evidence of weakness;
- an assessment being closer or more important;
- known assessment weighting or broader mark opportunity;
- the learner already being relatively strong elsewhere;
- exam-style practice becoming more useful as an assessment approaches;
- a prerequisite gap blocking other progress; or
- an activity being a realistic improvement opportunity in the time available.

Revision may explain **mark opportunity** where this is grounded in known assessment structure. It must not promise that a task will produce a specific number of extra marks unless evidence and claims governance genuinely support that precision.

A learner-wide recommendation must resolve to an active saved course. Removing a course from the learner's programme prevents it from influencing new learner-wide recommendations without deleting historical evidence.

Near-term scheduled tasks should retain one or more concise human-understandable reasons so REV can explain why Revision placed that work there when useful. Plan task entries should not repeat an inline **Why this?** line beneath every task; the surrounding adaptive-plan explanation should carry the routine rationale, with REV available for contextual explanation of a specific recommendation.

## 6. Today and the wider Plan experience

Home owns the immediate question: **What should I do now?**

**Today's Plan-first REV rule (Founder-approved in PR #619, 13 October 2026):** When a trustworthy, actionable Today's Plan exists, the exact next eligible activity in that day's deterministic ordered work is the one REV recommends across Home and the contextual REV guidance. This includes genuine learner-accepted commitments, not only freshly generated suggestions; completed, skipped, ineligible or dismissed work is not promoted as a new next action. A learner may request the next eligible item *on that same day* without secretly changing the plan. If there is no actionable work left today, show the truthful done/rest/empty state rather than silently inserting an unscheduled obligation. If no meaningful plan can be calculated (e.g., dates or availability missing), REV may give a separate supported immediate fallback explicitly identified as **not scheduled**, never falsely called 'on today's plan'. Unavailable/partial accepted-session data must not create fictitious capacity or a next-planned-item claim. The Start action must reach the exact supported activity type and context, including a verified exam question where selected; do not replace it merely because another activity is easier to route.

This refines **which** item Home/REV promotes and leaves the independent Course Overview course-scoped guidance, the student's freedom to choose, the learning-evidence model, and the rest of the weekly/long-term allocation rules unchanged.

Home should include:

- REV's concise learner-wide recommendation or guidance; and
- a smaller **Today's plan** summary that shows the current day's planned workload and links to Plan.

Plan is a primary learner destination and shows the wider adaptive programme across the learner's active courses. Plan does not need a large proactive REV hero; the plan itself is the dominant job. The normal contextual Ask REV route remains available through the governed learner shell and may also use the compact shared learner-header conversation treatment.

### Default information hierarchy — calendar-first Plan experience (24 October 2026, proposed)

Once planning inputs exist, Plan should prioritise the learner's actual timetable rather than a report of planner mechanics:

1. a compact Plan title with secondary **Study time**, **Exam dates**, and **Add session** actions that reuse current management flows;
2. a short row of the learner's real upcoming exams, nearest first, identifying assessment type, known date and countdown;
3. date navigation, a concise completion summary and a **Day / Week / Month** switch, with Week the default;
4. the selected calendar / agenda as the dominant visible content;
5. short supportive guidance for missed suggested work and independent study choices, with the existing Ask REV conversation route; and
6. deeper programme requirements, feasibility and preparation limitations only through progressive disclosure, except material safety/feasibility warnings that must remain visible.

The ordinary Plan must not display permanent study-time editing forms, a separate column of setup cards, a large preparation report, labels such as "Saved by you" / "Flexible from REV" or routine narration of exactly why items moved. Existing stored learner commitments and adaptive suggestions retain their different semantics and permitted actions; the interface need not present that distinction as an additional card taxonomy. Do not introduce a new session lifecycle or a competing planner.

A study-time completion summary reports recorded activity completion, **not** verified time-on-task or mastery. Day capacity comparisons use genuine saved availability, including date-specific exceptions; unknown availability is marked unknown rather than zero.

The student may ignore a suggested activity without punishment or automatic task debt. Saved personal sessions remain manageable through existing controls. REV can help someone choose different supported work without inventing unapproved scheduling functionality. The plan itself stays the main feature; explanations and longer-term details must not obscure it.

### Day view

Day is the most specific execution view.

It may show:

- the day's available revision capacity;
- specific recommended activities in current priority order;
- course/subject identity;
- expected duration as a coarse estimate; and
- a direct start action for supported activities.

Day remains a flexible workload rather than a clock timetable unless exact scheduling is separately approved.

### Week view

Week is the default Plan view and the main representation of the learner's current revision programme.

It should show the current seven-day window with each day's realistic capacity and currently allocated useful work. Desktop may use a seven-day calendar-like composition where it remains readable inside the shared learner canvas. Tablet and phone must reflow into an appropriate stacked/scroll-within-page chronology without ordinary horizontal page scrolling.

The week view is still an adaptive forecast. It must not imply that future activities are immutable appointments.

### Month view

Month is a strategic outlook, not a 30-day grid of falsely precise tasks.

It should emphasise:

- exam dates and important assessment milestones, including those beyond the next two months when known;
- week-level subject or skill priorities;
- broad workload/capacity outlook;
- where exam-style work is likely to become more important; and
- material constrained-capacity periods where useful.

Exact task precision should deliberately decline further into the future. The learner should be able to see direction without being misled into believing Revision knows the exact task they will need weeks in advance. Month navigation and an appropriate concise programme outlook must allow the learner to understand the whole known examination horizon, not imply preparation stops at 60 days. A long-range milestone is not a precise dated practice-task commitment.

### Missing setup state

Where the learner has active courses but has not supplied enough planning inputs, Plan should become a simple setup journey rather than showing empty management panels.

The preferred order is:

1. **Add your exams** — explain why exam dates matter and provide a clear route to add them; and
2. **Your weekly study time** — capture realistic Monday-Sunday recurring availability.

If one of those inputs already exists, do not force the learner to repeat it. The page should make clear that the plan will appear/update once sufficient inputs exist.

If there are no active courses, Courses remains the prerequisite because Revision must not create a programme from unsaved catalogue courses.

### Calendar boundary

Day/Week/Month are representations of Revision's adaptive planning forecast, not permission to turn Revision into a generic calendar, homework manager or fixed personal timetable.

## 7. Recalculation

The planner should recalculate when meaningful information changes and perform a quiet daily check to decide whether the current plan still makes sense.

Meaningful triggers include:

- a course being added to or removed from the learner's active programme;
- new learning or assessment evidence;
- reliable completion or meaningful engagement evidence;
- assessment date, scope or importance changes;
- availability changes;
- meaningful self-reported external revision;
- material learner choices or negotiated priorities; and
- other state changes that can materially alter the priority calculation.

The planner should not churn after every minor interaction.

Recalculation and communication are separate. The engine may update silently while REV surfaces or explains only changes that are materially useful to the learner.

## 8. Missed work is information, not debt

Revision must not require learners to move missed recommendations to another day.

If planned work is not completed, that fact becomes new context. The planner decides again what matters most using the learner's latest state and remaining time.

There should be no punitive backlog, streak debt or failure state created merely because a previous recommendation was not followed.

Day/Week/Month views must therefore display the latest forecast rather than accumulating overdue cards from earlier forecasts.

### Supportive restart behaviour

REV should translate the latest recalculated priority into a friendly, specific **restart invitation**, not a report on what the learner failed to do. On a return after missed work, a brief welcome and one current useful action are preferable to enumerating missed sessions. The student must not be required to explain absence or complete an emotional check-in to resume.

A learner's own statement that they are tired, unmotivated or have less time can affect coaching tone, offered task size and an explicitly confirmed planning preference; it is **not** assessment evidence or permission for the planner to invent a mood-based priority. The underlying priority calculation remains deterministic, with the wider programme trade-offs kept clear. Detailed companion behaviour and example interactions are governed by `20-brand-and-experience/REV Guidance and Conversation Pattern.md`.

## 9. Activity state and reconciliation

Where possible, Revision should infer useful activity state from reliable in-product evidence.

The product should distinguish:

1. recommendation offered;
2. activity started;
3. meaningfully engaged; and
4. completed.

A navigation click is not completion where the activity has a meaningful completion event.

At useful return points, REV may use lightweight reconciliation:

- if high-confidence evidence already exists, confirm it only where useful and ask whether anything else was done;
- if little evidence exists, ask a simple question about revision since the learner was last seen; and
- after a longer absence, ask about the period since the last visit rather than interrogating every missed day.

External self-report is useful planning context but is lower-confidence evidence and must not directly create mastery or readiness claims.

## 10. Learner choice and negotiated priorities

The learner can always choose different work from Revision's recommendation.

REV should also support natural conversations such as:

- "I want to focus more on Spanish this week.";
- "Can we do more essay practice for a few days?"; or
- "I want to work on this topic instead."

REV should listen, discuss and advise rather than blindly accept or refuse.

A learner preference may legitimately change short-term allocation and sequencing. For example, a heavier week in one active course may be reasonable if another is currently stronger and can be brought forward later.

Before applying a material preference, REV should explain relevant whole-programme consequences. The learner should remain able to see how the choice affects competing active courses, assessments, coverage and remaining capacity.

> **REV listens and adapts, but keeps the whole picture visible.**

A preference is planning context. It does not improve objective mastery or readiness by itself.

## 11. Insufficient capacity

If realistic remaining availability is no longer sufficient to cover all meaningful work before an assessment, Revision should enter a calm **priority mode**.

Insufficient time is a planning condition, not a learner failure.

The planner should shift from broad coverage to maximising the value of the remaining time. It should favour, where appropriate:

- important weak or under-covered areas;
- high-value gaps with realistic improvement potential;
- exam-readiness activity when the assessment is close;
- work supported by stronger evidence of need; and
- a sensible balance across competing assessments and active courses.

It should deprioritise already-strong material, low-value repetition and superficial coverage where those uses of time are less valuable.

Learner-facing language must remain calm, factual and action-oriented. Avoid shame, blame, artificial urgency, panic-inducing countdowns and generic labels such as `failed`, `bad`, `behind` or `at risk` merely because capacity is constrained.

A neutral Plan state such as **Prioritising** may be used if UX validation supports it.

Where a modest increase in availability would materially improve the outlook, REV may make a specific optional suggestion and explain what that time would unlock. If the learner cannot or does not want to add time, Revision continues to optimise the time the learner does have without judgement.

The intended learner outcome is:

> **I know what matters most now, I have a realistic plan for the time I have, and I can still make useful progress.**

## 12. REV experience

REV is a living, context-aware coaching presence, not a menu of AI functions and not primarily a peer navigation destination.

The ordinary access pattern is persistent **Ask REV** from the learner's current screen. Opening Ask REV should feel closer to **How can I help?** than to a dashboard or blank generic chatbot.

REV may use approved context including the learner's active saved courses, current plan, assessments, recent activity, progress evidence, confidence, current course/subject/topic, current activity or feedback and bounded conversational context.

It should use context quietly. It should not recite everything it knows about the learner.

Suggested prompts may be dynamic conversation starters, but natural text/conversation remains primary.

Opening Ask REV from Home, Plan, Progress, Courses or an activity should preserve the current context so the learner does not need to explain where they came from. Desktop should normally preserve the underlying screen while a substantial conversation panel opens; tablet/mobile should use an appropriate sheet or overlay. A full REV workspace may still be offered for longer conversations.

Plan may use the shared compact `Got something else on your mind?` / `Ask REV anything…` learner-header treatment, but it should remain visually secondary to the planner and must open the same contextual REV conversation layer.

## 13. Proactive support and notifications

REV should be proactive primarily inside the product.

It may surface contextual guidance when there is a materially useful reason, including a meaningful priority change, assessment context, evidence change, capacity constraint or genuine improvement.

External push/email communication should be selective, useful and learner-controlled. It must not become attendance policing, streak pressure or guilt-based re-engagement.

A daily push such as `Your plan for today is ready` should not be assumed during first-run setup. Revision should first demonstrate planner value and then invite the learner to opt in.

Email should normally be lower-frequency and suited to broader-value communication such as a weekly outlook or important assessment summary.

## 14. Primary learner navigation

Adaptive Revision Planning does not define a second learner navigation model.

The current learner-wide destinations, desktop/sidebar behaviour, tablet rail, phone bottom navigation, contextual course drawer, account placement and persistent Ask REV access are governed by `Global Learner Navigation.md`. Their visual geometry is governed by `20-brand-and-experience/Learner Design System.md`.

Plan remains the learner's adaptive programme destination and Home remains the default signed-in destination. Planner logic must not create navigation variants merely to expose planning functionality.

## 15. MVP boundary

The first implementation must prove the core adaptive loop rather than every possible planning feature.

### Required for MVP

- add and edit assessments with date, type and simple scope;
- capture realistic recurring Monday-Sunday availability and date exceptions;
- deterministic cross-course priority calculation across the learner's active programme;
- today's recommendation and today's plan on Home;
- dedicated Plan page with Day / Week / Month adaptive views, with Week as the default and lower future precision;
- event-triggered replanning plus quiet daily reconciliation;
- clear recommendation reason codes / explanations;
- learner ability to choose different work;
- lightweight REV negotiation of short-term priorities;
- recommendation-to-activity linking and reliable activity-state events;
- lightweight external revision reconciliation;
- insufficient-capacity / priority-mode behaviour;
- persistent context-aware Ask REV entry and planning explanation;
- current governed learner shell/navigation and persistent Ask REV access from `Global Learner Navigation.md`;
- minimum viable product analytics and Founder/Admin health signals; and
- accessible loading, empty, unavailable, low-evidence and error states.

FI-020 learner-course membership is foundational programme context for these planner behaviours and must be used once that feature is implemented; the planner must not fall back to treating the complete published catalogue as the learner's programme.

### Deliberately not an MVP dependency

- exact active-study-time inference;
- generic external calendar integration;
- exact clock scheduling;
- automatic ingestion of every official exam date;
- sophisticated long-term grade forecasting;
- high-frequency push programmes;
- detailed manual revision logging; or
- using an LLM to calculate schedules.

These may be developed later if evidence supports them.

## 16. Commercial packaging recommendation

Packaging must preserve a genuinely useful Free experience while giving paid tiers materially stronger value. Exact prices, final plan names and entitlement mechanics remain governed through commercial/subscription authority.

Learner course membership itself is foundational product truth and is **not** tier-gated by FI-020.

### Free — prove the core value

Recommended Free capability:

- manage supported active courses;
- add assessments and basic availability;
- receive a useful today recommendation;
- basic adaptive planning;
- view today's plan and a limited wider-plan outlook;
- basic evidence-led prioritisation and replanning;
- lightweight REV explanation of why something is recommended.

Free must be capable of helping a learner make real revision progress. It must not be a deliberately broken demo.

### Level 1 — actively manage the revision programme

Recommended Level 1 value:

- full multi-course / multi-assessment adaptive planning;
- full week and wider-plan visibility;
- richer evidence-led prioritisation;
- full automatic replanning;
- stronger planning explanations and confidence/readiness integration;
- useful planner notifications/preferences; and
- greater scale/depth than Free.

### Level 2 — fullest intelligent coaching experience

Recommended Level 2 value:

- the fullest REV conversational coaching around the plan;
- deeper negotiated priority conversations;
- advanced personalised explanation and coaching;
- premium AI-intensive support and advanced contextual guidance; and
- other premium tutor capabilities defined with FI-003 REV and FI-002 entitlements.

Do not create arbitrary limits solely to frustrate Free. Final entitlement boundaries should be decided with FI-002 so planner packaging and the wider subscription model remain coherent.

## 17. Measurement contract

Primary hypothesis:

> When Revision turns exams, available time and learning evidence into a continuously adapting plan while keeping today's action simple, students spend less effort deciding what to revise and more of their useful revision effort on work likely to improve readiness.

### Adoption

Measure, with denominators:

- eligible learners who add an assessment;
- learners who add realistic availability;
- learners who receive an actionable plan; and
- learners who open Plan after receiving guidance.

### Useful engagement

Measure:

- recommendation offered → started → meaningfully engaged → completed;
- recommendation acceptance versus deliberate alternative choice;
- plan-driven starts;
- learner-negotiated priority changes;
- useful re-entry after inactivity; and
- frequency/reason for replanning.

Raw plan generation is not a success metric by itself.

### Student value / outcome

Assess:

- whether revision increasingly reaches evidence-backed priority areas;
- change in coverage/mastery/readiness where the evidence model supports it;
- recovery after disrupted revision or inactivity;
- improvement in confidence calibration over time; and
- whether constrained-time learners continue to complete useful high-priority work.

Time spent alone is not learning evidence.

### Guardrails

Monitor:

- recommendations/plans referencing courses outside the learner's active set;
- impossible or pathological plans;
- repeated plan churn;
- false completion;
- unexplained recommendation changes;
- recommendation concentration that starves another active course without an understandable reason;
- notification opt-out / complaint patterns;
- excessive AI cost;
- accessibility failures; and
- learner-facing claims stronger than their evidence.

## 18. Founder/Admin assurance

Admin should answer:

- Is the planner operational and generating plans successfully?
- How many eligible learners have active plans?
- Are today's plans actionable?
- Are recommendations restricted to each learner's active course set?
- Are recommendations being started and completed?
- How often do learners deliberately choose something else?
- Why is the engine replanning?
- How often is priority mode triggered?
- Are there overloaded/impossible plan states?
- Are recommendations concentrated unexpectedly by course/subject/topic?
- Are there scheduler/recalculation failures?
- Are plan engagement and learning evidence moving together or diverging?
- What is planner/REV cost to serve?

Founder views should favour trends, denominators and actionable exceptions rather than vanity totals.

Operational failures and materially bad planning states should be capable of surfacing through the wider Assurance/System Health model with appropriate severity.

## 19. Trust, privacy, accessibility and safety

Implementation must comply with the existing evidence, claims, privacy and safeguarding authorities.

Specific requirements include:

- treat learner-course membership as private learner programme context and enforce authenticated ownership;
- collect scheduling and behaviour data only where it creates clear product value;
- make communication preferences controllable;
- treat REV conversations as private student data;
- never convert course membership, activity time or self-report directly into mastery/readiness proof;
- ensure claim strength matches evidence strength;
- avoid manipulative urgency, shame and dark patterns;
- keep the full planner and navigation operable by keyboard and assistive technology;
- ensure the persistent Ask REV action has a clear accessible name and usable touch target at every breakpoint;
- make chronology, priority and status understandable without relying only on colour;
- support reduced-motion preferences where REV presence or navigation uses animation;
- keep plan changes understandable for learners with cognitive or attention-related accessibility needs; and
- provide usable fallback behaviour when planner or AI services are unavailable.

Detailed legal, age-related notification/consent and data-retention requirements must be verified against current authoritative UK guidance before production reliance, as required by the Privacy and Student Data Principles.

## 20. Implementation boundary

This authority defines what the product should do. It does not itself prove that the current runtime implements it.

Before implementation begins, the Governed Implementation Workflow and AI Agent Constitution require the implementation team to prove the canonical learner route, runtime and entry point and to classify any duplicate/legacy surfaces.

Implementation evidence must then be recorded in code and relevant technical documentation without redefining this product authority.

## Documentation impact

Version 0.5 preserves the Founder-approved Plan experience direction of 27 September 2026 and records the 29 September 2026 refinement that routine Plan task entries no longer repeat an inline **Why this?** rationale beneath every task. Recommendation reasons remain part of planner truth and remain available for contextual explanation through REV when useful. The schedule-first Day / Week / Month structure, Week default, decreasing future precision, recurring Monday-Sunday availability, setup-first missing-plan states, compact adaptive-plan explanation, secondary exam/settings management and governed learner navigation remain unchanged.

## 9. Practice answers and confidence (Practice v2.2, 6 October 2026)

*Added with Practice v2.2 PR 2 at the Founder's request. The rule is plain and fixed; it is not a model's choice.*

In Practice, before an answer is checked the student says how sure they are: **Guessing**, **Fairly sure** or **Certain**. Choosing one is what checks the answer. The plan, REV and topic status read what is saved; the plan updates without a message.

- **A right answer that was only a guess is weaker evidence** than a right answer the student was sure of. It counts as half of a right answer in the existing readiness engine (`GUESSED_RIGHT_PERCENTAGE`, 50). It also comes back once later in the same session, so the note "I'll check this one again soon so it sticks" is true.
- **A wrong answer the student was certain about is the gap most worth closing.** A wrong answer cannot score below zero, so it counts as a stronger gap in the recommendation: a topic with a certain-but-wrong answer that the student has not since answered correctly goes to the front of REV's next-topic choice, and REV's reason says so. A wrong answer comes back later in the session whatever the confidence.
- **Live topic status is whatever the existing readiness engine says** after each saved answer. No new formula was added. Confidence changes only the two things above.
- **Level.** A session starts at Recall. Two right answers in a row step up one level (Recall, Apply, Analyse). A wrong answer keeps the level the same; the level never steps down. The level of a question comes from its AO tags (AO1 Recall, AO2 Apply, AO3 or AO4 Analyse); a question with no AO tag counts as Apply.
- **Honesty.** Confidence is the student's own statement. It is never shown as a score, a streak or a reward, and it is never used to say the student "knows" something.

## FI-001 controlled programme-first pilot — Founder direction, 20 October 2026 (pending governed merge)

The Founder authorised preparation of a **restricted production-site pilot** so that genuine learner observation and independent educational review can inform final product acceptance. This is authorisation for this *narrow release scope*, **not** approval to merge PR #637 or claim the 13 student-value outcomes are professionally validated. Content Accuracy Assurance Gate requirements remain in force; unverified written marking cannot be published as independently assured.

- Only an explicitly marked learner with a server-verified Supabase Auth `app_metadata.revision_fi001_pilot === true`, or an internal reviewer holding the existing RLS-protected Admin role **and** a matching, separately verified Auth identity, can receive the new programme-first implementation. Unknown/failed verification must select the approved existing planner instead. Do not use learner-editable user metadata, local-storage flags, subscription tiers or billing plans to select a cohort.
- Existing non-pilot Student experiences remain accessible, including the existing Home, Plan, REV, Courses and Progress journeys. A pilot marker never conveys educational mastery/readiness, commercial entitlement or permission to read another person's data; standard RLS and accessibility obligations remain intact.
- Within the cohort, available Learn and supported scoped Practice are permitted only with their actual existing provenance and uncertainty. **Unreviewed original full-paper simulations, written self-marking, and their direct Exam Prep/Start routes must be withheld** until independent A3/A4 assurance. Preserve pre-existing accepted commitments without silently marking them completed. Identify paper-response coverage explicitly as unassured or omitted, not prepared.
- No grade prediction, optimum planning-quality assertion, full-syllabus/AO coverage claim or measured learning gain is permitted. The governed evidence model remains the sole owner of factual measured learning; planner interactions do not confer mastery.
- Supervised, consented, privacy/safeguarding-reviewed testing may be used to collect authentic student-comprehension observations, and qualified independent educational reviewers may perform A3/A4, syllabus-option and all thirteen scenario judgements **during the restricted pilot**. Material assessment uncertainty cannot be silently accepted or exposed as valid marking in the meantime. Final unrestricted publication still requires content and teaching-quality acceptance, issue resolutions and recorded observations.
- The pilot must be reversible through the approved main/Pages release process; account enrolment, revocation and participant access are operationally controlled. Founder-specific final PR merge approval remains separate. This scoped pilot rule takes effect only if its governed branch is approved and merged.


## Proposed FI-007 private test integration (25 November 2026)

Not active until specific governed merge and scoped FI-007 Ready. In the explicitly authorised family test described in `Assisted Exam Answer Marking.md` and #706 comment 7169656725, consume eligible pilot written marks via the existing shared evidence engine; do not create a parallel recommendation engine. Exercise ordinary Home, REV, Progress and Plan updates, including specific mapped weakness repair and a different independent retest where available. Preserve scope, calibration status, evidence confidence and assisted-attempt distinctions. Corrections or withdrawal of pilot evidence must trigger deterministic recomputation of recommendations without destroying prior learner progress. No invented repair asset, exact-skill inference from an overall mark alone, or public examiner-calibration claim. Outside this bounded test the validated-evidence rules remain unchanged.

### Proposed FI-007 engineering-only stage clarification — 30 November 2026

Subject to explicit Founder approval and governed merge of the specific amendment in `10-product-governance/Assisted Exam Answer Marking.md`, followed by separate scoped human engineering Ready: integration and weighting/recomputation tests may be built with isolated synthetic identities only, without real learner-data activation. Actual evidence controls, weighting, independent assessment and full recomputation proof remain mandatory before the separate private learner activation decision. No live projections may consume unapproved pilot results; no general relaxation of evidence or privacy authority.
