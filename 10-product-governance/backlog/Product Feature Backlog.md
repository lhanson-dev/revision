# Product Feature Backlog

**Document type:** register  
**Authority:** non-authoritative product-management backlog  
**Status:** active register  
**Owner:** Product  
**Purpose:** Canonical inventory of product features, their current product-management lifecycle state, and the evidence needed to progress them through governed product definition, implementation and production verification.

## Status model

Use the following normal lifecycle consistently:

`New → To Do → Analyse → Ready → In Progress → Live`

- **New** — feature captured for consideration; no human decision has yet established that the feature belongs in Revision.
- **To Do** — explicit human product decision recorded that the feature belongs in Revision, supported by the applicable governed product authority/decision evidence; Definition-of-Ready analysis has not yet started.
- **Analyse** — active work is underway to challenge, define and prepare the feature to satisfy the complete Definition of Ready.
- **Ready** — every applicable Definition-of-Ready criterion has passed and explicit human approval to proceed to development has been recorded.
- **In Progress** — governed implementation has actually started on the approved Ready scope.
- **Live** — production evidence confirms the feature is available on the canonical production runtime.

Exception/disposition states:

- **Parked** — deliberately not progressing now, but potentially worth revisiting.
- **Rejected** — deliberately not pursuing; retain the rationale.
- **Retired** — previously approved/live capability deliberately withdrawn or superseded.

The detailed lifecycle, human approval boundaries, Definition of Ready and `Start / Continue / Status FI-XXX` invocation protocol are governed by `80-company-workflows/Feature Definition and Measurement Workflow.md`.

A status in this register must not be used to bypass repository authority. In particular:

- `To Do` must reflect an approval/authority decision; the backlog label does not create product authority by itself;
- `Ready` requires complete applicable Definition-of-Ready evidence plus explicit human approval and cannot be self-approved by an AI agent;
- `In Progress` requires actual governed implementation, not a prototype or feasibility spike; and
- `Live` must not be asserted without production implementation evidence.

## 20 August 2026 lifecycle migration note

The previous `Idea / Exploring / Candidate / Approved / Planned / Building / Live` model has been retired in favour of the clearer lifecycle above.

Existing entries were migrated conservatively rather than by mechanical renaming:

- former `Idea` entries become `New` unless current authority already establishes that the capability belongs in Revision;
- former `Candidate` entries become `To Do` only where current approved product authority already establishes the capability direction; otherwise they become `New`;
- former `Exploring` entries become `Analyse` only where active Definition-of-Ready work is genuinely underway; research-only exploration does not imply current analysis;
- `Live` remains `Live` where production evidence already exists; and
- `Parked` remains `Parked`.

No feature is treated as `Ready` merely because earlier work described or researched it. The new Definition of Ready applies before future material implementation begins.

## 2027 examination readiness — proposed Founder-directed delivery queue (27 December 2026)

Programme management overlay only: not new FI identifiers, normative authority, feature Ready approval, defect severity or a competing issue tracker. Existing #698 owns content, #703 integrated outcome, #765 learner feedback; use the existing Product Recovery Control Plan and acceptance matrix. Scope: AQA 7132 v2.0 and 7182 v1.4, summer 2027. Baseline is conservative and provisional pending full exact-release and candidate reconciliation; zero of eleven outcomes verified fully accepted in evidence inspected, not zero functionality delivered.

| Outcome | Programme state | Existing owners / evidence | Dependencies / acceptance / next action |
|---|---|---|---|
| P0-01 Business specification | In progress | #698, #842 draft audit, #836 merged | Reconcile 504 provisional rows and source denominator; verify adequate published Learn/Practice for every applicable obligation incl quantitative annex; correct residual exceptions, independently review. |
| P0-02 Psychology specification | In progress | #698, #700 candidate, #787 | Business first; verify compulsory and supported option paths, mathematical and research skills, adequate teaching/practice and independent review. Reconcile source-to-live gaps. |
| P0-03 Written marking | In progress | #706, FI-007, #872/#875/#860 merged, #877 open | Exact question/AO/levels and alternative-credit calibration, safe protected persistence, failure/uncertainty and activation controls; no ordinary learner marking claim from synthetic tests. Finish bounded provider evidence. |
| P0-04 Feedback/improvement/reassessment | In progress | #706, #876 merged f3e053426ae32d15faa42784cdec8501bc6ef06b, path-to-live success run 50420057720; #877 open | P0-03/05; preserve original and separately assisted response; provider re-mark, unsent draft recovery, independent later reassessment, no assisted mastery credit. |
| P0-05 Exact skill evidence | Production released (bounded slice only) | #704, #739 release 41142717809 | P0-01/02/03 as applicable; exact independently assessed skill, provenance, durable scope and no cross-credit; inventory remaining assessment families. |
| P0-06 Weakness repair/retest | Production released (bounded Business only) | #705, #809 release 42423925257, #843 open, #844 reviewer merged | P0-05 and source-approved repair supply; targeted repair then different independent scored test, truthful evidence; reconcile #843 educational review and integrate. |
| P0-07 Integrated loop | In progress | #703, #704–706, #843 | P0-01–06/08/09/10; prove full canonical learner journey both subjects, one planner, coherent Home/Plan/REV/Progress; integrate and test rather than duplicate. |
| P0-08 Whole-exam planning | Awaiting assurance | FI-001, #694 closed but acceptance explicitly outstanding, #709/#756 released, #703 | P0-05/06 and adequate course supply; rolling 14-day plan through final exam, realistic capacity, honest feasibility and replanning; verify via #703, do not infer completion from closed #694. |
| P0-09 Paper/question/marking assurance | In progress | #698/#706, LF-05, #834 open research, #854 historical ledger | All six papers, choices, timings, tariffs, stimulus, AO and marking; November evidence six live/33 held, recheck current exact dispositions, preserve training-only and rights boundaries. |
| P0-10 Account/session/progress | Blocked for self-service email assurance; partial released | #665/#693, #691/#827, #728 release evidence | Confirm current hosted email configuration; if unresolved provider/domain/SMTP owner dependency. Verify ordinary signup/reset, safe resume/retake and cross-device persistence; no weakening RLS. |
| P0-11 Student acceptance | Awaiting assurance | #703/#665/#765, audits/2026-11-02-private-learner-acceptance-matrix.md | All P0 outcomes; additive exact-release local/hosted/observed evidence, both courses, negative/recovery paths; synthetic CI or production smoke alone cannot close. |

P1: MCQ quality (#787/LF-03), practice coverage (#698), flashcards (#765/LF-06), usability (#765/Defect Register), contextual REV (FI-003/#703), cross-device experience (Assurance Coverage Register). Promote material assessment validity, accessibility, security, data integrity or exam-readiness blockers to P0 ownership above; retain defect severity independently.

P2 deferred allocation: scalable Content Factory (#661), additional courses, teacher dashboards (FI-024), subscriptions/commercial, marketing (#833), public launch (#663). Existing authority and essential present-day safety/data protection unchanged. Earlier recovery permission for independent Factory work and marketing parallel proposal do not grant current programme capacity; this is a prioritisation proposal, not cancellation or authority rewrite.

Workstream limit: default three active delivery streams, A content P0-01/02/09 (Business first), B marking/evidence P0-03/04/05, C repair/integration/plan P0-06/07/08. P0-10 interrupts where urgent; P0-11 continuous assurance and final acceptance. These are recommended allocations, not claims of currently running jobs. Existing open PRs outside these streams are deferred or require disposition review, not automatically closed. #842/#834/#700 overlap with current audits and written supply: reconcile rather than duplicate; #815/#770/#733 are stale-status documentation candidates, verify before reuse. #744 source identity, #811 flashcards, #812 language checks remain separately scoped. No merge inferred.

Each dedicated conversation must update existing issue/PR and relevant technical/assurance records with exact main/head, release and acceptance evidence, remaining scope, blockers, next action and P0 identifier; update this overlay when delivery state changes through governed PR. Programme states: Not started, In progress, Blocked, Awaiting assurance, Awaiting Founder approval, Production released, Fully accepted. Partial release is explicitly bounded; only Fully accepted counts. Status: reread main/issues/PRs/deployment/acceptance, report scorecard, delta, active streams, gaps, blockers, approvals, next three actions and schedule risk. Backlog: outstanding queue. Next: highest actionable prompt. Add to backlog: assess and route to existing owner. No unsupported percentage or date forecasts.

## Prioritisation dimensions

When an item is assessed, consider:

- student problem severity;
- strategic fit with Revision's core product loop;
- likely student value and educational value;
- evidence/learning value generated for personalisation;
- differentiation and defensibility;
- adoption, engagement and retention potential;
- commercial value where relevant;
- Free / Paid / Premium value-ladder potential where relevant;
- implementation complexity;
- operating, AI/token and content cost;
- dependencies and sequencing;
- accessibility, safety, privacy and trust risks; and
- opportunity cost versus stronger alternatives.

---

## FI-001 — Intelligent Exam Calendar / Adaptive Revision Planner
**20 October 2026 programme-first status:** Founder-authorised programme-first FI-001 is **In Progress** in [draft PR #637](https://github.com/lhanson-dev/revision/pull/637), not Live or approved to merge. The original Business Paper 1 authored 15 MCQs now have explicit keys and cannot credit incorrect self-awarded answers. Code-head exact CI #39391861951 and frozen 13-case comparison #39391862053 passed at `d73ea0bedad18cc6cac94ec2c0b0e0124a2084af`; documentation commits require new final-head CI. All thirteen frozen cases are educationally PARTIAL (automated evidence is not expert signoff), with qualified A3/A4 review, full R1-11 published Learn observation, and actual student-comprehension evidence still outstanding. 20 October Product Owner decision, 44-item expert handoff and supervised student study protocol are indexed in `INDEX.md`. FI-009–012 remain excluded; no normative scope change or Founder-specific merge approval is inferred.


**Status:** Live  
**Captured:** 2026-08-19  
**Capability fit:** Guide; Progress and Readiness  
**Approved authority:** `10-product-governance/Adaptive Revision Planning.md`  
**Implementation evidence:** PR #58; canonical `/app/` runtime; `docs/technical/Adaptive Revision Planner Implementation.md`; current production `planner-v1` backend-readiness contract  
**Current assessment:** Founder-approved product direction implemented in the canonical learner runtime; assurance remains intentionally Partial for persistence/reload and exact path-to-live lineage where recorded in the Assurance Coverage Register

### Student problem

Students often know they need to revise but struggle to turn multiple subjects, topics, deadlines and limited available time into a realistic plan. Static revision timetables quickly become obsolete when work is missed, progress changes or an exam gets close.

### Implemented capability

Revision allows the learner to record upcoming assessments, realistic revision capacity and bounded planning preferences. It combines those inputs with specification coverage and learning/readiness evidence to create a calm adaptive plan.

The planner uses deterministic, testable logic rather than an AI-model call to calculate priorities. It can respond to:

- exam/assessment date;
- assessment importance;
- available study time and date-specific exceptions;
- specification/syllabus coverage;
- current learning/readiness evidence and evidence confidence;
- remaining useful workload;
- recent planner/activity state; and
- bounded temporary learner priorities.

### Adaptive behaviour

The differentiating behaviour is continuous replanning rather than generation of a one-off timetable.

If a student misses planned work, Revision recalculates from the latest state without creating task debt or presenting the missed session as failure.

If there is no longer enough realistic capacity to cover everything, Revision enters a calm prioritising state and concentrates on the highest-value work rather than pretending the original plan remains achievable.

As new validated learning evidence is created, the plan can change priorities accordingly.

### REV role

REV explains important planning decisions in plain language and can discuss bounded short-term learner preferences. REV does not replace the deterministic planner calculation and planning preferences do not become mastery/readiness evidence.

Current loop:

`assessment dates + availability → adaptive plan → study → learning evidence → updated readiness → reprioritisation → adaptive plan`

### Guardrails

The feature must not become a generic calendar or homework-management system. It continues to avoid:

- filling every available hour simply because time exists;
- punitive red-state or streak mechanics for missed study;
- creating guilt when plans change;
- false precision about likely grades or outcomes;
- optimising solely for syllabus completion when evidence indicates a different priority; and
- presenting an impossible plan as achievable when available time is insufficient.

**Current FI-001 R2 lifecycle (14 October 2026):** The Founder explicitly approved the bounded [R2 Definition of Ready](FI-001%20Evidence-led%20Planner%20R2%20Readiness%20Analysis.md) conditional on PR #628 merge; [Ready receipt](https://github.com/lhanson-dev/revision/pull/628#issuecomment-6170900923), verified merged PR #628 commit `97d209c73025af9590ed06bb89034bf222fb3a4d`, and successful production path-to-live #38582007979. R2 now **Ready**; the separate **R2a implementation is In Progress** on its governed branch/PR, not yet Live. Existing FI-001 functionality remains Live; **R3–R5 still are not Ready**. The original 12–13 October analysis below is historical and describes the position at that date; it is not a current rejection of R2. R1-11 assurance remains PARTIAL under #621 and is not waived by this readiness approval.

### Evidence-led programme enhancement — analysis (12 October 2026)

FI-001 remains **Live** for its current behaviour. A separately governed material enhancement is being defined to extend the programme through the last known examination, balance active courses, create research-informed retrieval/checkpoint opportunities and enforce strict paper-date safety without another planning engine. Non-authoritative sources: `research/Evidence-led Adaptive Planner Proposal - 2026-10-12.md`, `research/Evidence-led Planner Algorithm and Benchmark Contract - 2026-10-12.md`, `research/Evidence-led Planner Learning Science Register - 2026-10-12.md`, and `research/FI-001 Evidence-led Planner Definition of Ready Assessment - 2026-10-12.md` (research PR #606 merged to main; research evidence remains non-authoritative and does not itself approve new product behaviour). The FI-001 v0.6 product authority and REV v2.3 recommendation reconciliation were Founder-approved and merged in PR #609. **R1 alone was explicitly approved `Ready` by the Founder on 13 October 2026** ([decision on PR #611](https://github.com/lhanson-dev/revision/pull/611#issuecomment-6139380663)); R2–R5 are not Ready.

**R2 Definition-of-Ready proposal — 14 October 2026 (Analyse, not Ready):** `10-product-governance/backlog/FI-001 Evidence-led Planner R2 Readiness Analysis.md` now describes the bounded full-known-exam/weekly-envelope implementation, separate near-term forecast and accepted-session read windows, acceptance tests, unchanged core Free planning, R1-11 assurance limitation and proposed Founder Ready gate. This is analysis, **not** R2 development authorisation. Existing R2–R5 lifecycle exclusions remain effective until explicit Founder approval.

**R1 Definition-of-Ready — human-approved `Ready`, 13 October 2026:** `10-product-governance/backlog/FI-001 Evidence-led Planner R1 Readiness Analysis.md` (correctness, deadline eligibility, shared-paper non-duplication and one Home/Plan/REV recommendation authority). Human approval recorded against the exact merged analysis in [PR #611 comment](https://github.com/lhanson-dev/revision/pull/611#issuecomment-6139380663). **Lifecycle gate:** FI-001 remains `Live` for the current implementation; its separately bounded R1 enhancement is `Ready` but **not `In Progress`** until governed production implementation actually starts. R2–R5 still require their own Ready decisions, and the overall evidence-led programme is not approved wholesale. FI-006 stays `Ready` for the optional low-strength starting check only; FI-009, FI-010, FI-011 and FI-012 retain their current `New` status and own approval boundaries. No second planning feature/engine is created. R1 implementation must follow `docs/technical/FI-001 R1 Codex Implementation Handoff.md`, be verified independently and record code/technical documentation/assurance in scoped PRs; each merge still needs Founder approval.

### Remaining maturity work

FI-001 is live, but the Assurance Coverage Register still records deliberate gaps including:

- database-backed planner setup/reload/replan integration;
- browser/client persistence-reload assurance;
- authorised protected Edge Function integration paths;
- automated accessibility coverage; and
- exact CI → Founder-approved merge → production readiness → deployment → smoke lineage correlation.

These are assurance/maturity work on the existing live capability, not evidence that FI-001 is still unimplemented.

### Promotion / implementation record

FI-001 is promoted into `10-product-governance/Adaptive Revision Planning.md` and implemented in the canonical runtime. Future material behaviour changes must update the relevant normative authority first; implementation changes must keep technical documentation and assurance evidence aligned.

---

## FI-002 — Subscription Plans / Feature Entitlements and Upgrade Journey

**Status:** Analyse  
**Captured:** 2026-08-19  
**Capability fit:** Commercial capability evolution; cross-cutting product entitlement layer  
**Authority context:** Free, paid and premium tiers are already anticipated in `Scope and Capability Taxonomy.md`; exact entitlements, pricing and boundaries remain deliberately undefined.  
**Analysis record:** `10-product-governance/backlog/FI-002 Subscription Plans Analysis.md`  
**Lifecycle evidence:** Founder approved `New → To Do` on 2026-08-20; active Definition-of-Ready analysis is underway. Material implementation must not begin until explicit human-approved `Ready` status.  
**Current assessment:** High commercial importance; approved three-tier architecture is Free = useful core intelligent Revision, Paid = complete self-service Revision, Premium = deepest personalised REV/AI experience; exact entitlements, allowances, pricing, purchaser journey and billing architecture remain unresolved

### User and business problem

Revision needs a sustainable paid model without making the free experience feel broken, misleading or unusable.

Students should be able to start using Revision for free, understand the value of the product and make meaningful progress before being asked to pay. At the same time, paid plans need to provide clear, desirable additional value that is visible enough to motivate upgrading.

### Proposed capability

Introduce a subscription and entitlement system that understands the current user's plan and consistently determines which features, limits and benefits they can use.

The product should support multiple plan levels rather than a single free/paid switch, with exact plan names, prices and entitlements governed separately.

The app should:

- know the authenticated user's current subscription plan and entitlement state;
- apply that entitlement state consistently across all relevant surfaces and APIs;
- show the broader Revision product and its premium capabilities to free users rather than hiding the existence of paid features;
- clearly distinguish available features from features requiring an upgrade;
- when a user intentionally tries to use a locked capability, explain the benefit and present an appropriate upgrade journey;
- unlock the correct capabilities promptly after a successful plan change;
- handle downgrade, cancellation, expiry, failed payment and entitlement refresh states safely; and
- give the user a clear place to understand their current plan and available upgrades.

### Product principle

**Free must feel genuinely useful. Paid must feel materially better.**

The free product should be capable of proving Revision's core value and helping a student make real revision progress. Upgrade pressure should come from seeing meaningful additional benefits, not from deliberately crippling basic use after acquisition.

### Premium discovery / locked-feature behaviour

Premium features should remain discoverable in the interface where that improves understanding of the product.

A locked feature should not masquerade as available. Its state should be understandable before or at the point of interaction.

When a free or lower-tier user reaches a locked feature, the upgrade experience should explain:

- what the capability does;
- why it may be useful to this student;
- which plan unlocks it; and
- a simple route to compare or upgrade plans.

Upgrade prompts should be contextual rather than constant. Revision should avoid filling the learning experience with repeated paywalls, banners or manipulative urgency.

### Entitlement model

The technical design should favour capability/entitlement checks over scattered hard-coded plan-name checks.

Conceptually:

`user → subscription state → plan → entitlements/limits → product capability access`

This should allow plan packaging to change later without requiring entitlement logic to be rewritten throughout the application.

### Guardrails

The feature should avoid:

- making the free tier a non-functional demo;
- unexpectedly blocking an activity the student reasonably believed was free;
- hiding all premium functionality so students cannot understand upgrade value;
- deceptive countdowns, false scarcity or manipulative upgrade mechanics;
- entitlement enforcement only in the UI while protected server/API actions remain callable;
- tying educational truth, scores or readiness claims to payment status; and
- making cancellation or plan management deliberately difficult.

### Dependencies / questions to assess

- approved pricing and packaging strategy;
- exact free/paid/premium entitlement matrix;
- payment/subscription provider and billing architecture;
- account model, including who purchases when a parent pays for a student's plan;
- upgrade/downgrade/cancellation lifecycle;
- trials, referral-earned access and promotional entitlement handling;
- server-side entitlement enforcement and caching strategy;
- analytics for upgrade exposure, intent, conversion and churn;
- treatment of AI/token-intensive features and usage allowances; and
- consumer/subscription legal requirements applicable to the chosen commercial model.

### Promotion impact

If approved, this requires dedicated product/commercial authority defining pricing, plans and entitlements rather than embedding those rules only in implementation.

Review and update at minimum:

- `10-product-governance/Scope and Capability Taxonomy.md`;
- new product-facing plan/entitlement authority under `10-product-governance/`;
- relevant `60-business-operations/` commercial authority;
- `10-product-governance/Core User Journeys.md` for upgrade and plan-management journeys;
- relevant experience authority for paywall/locked-feature behaviour;
- privacy/security requirements for billing/account data; and
- technical architecture and implementation documentation.

---

## FI-003 — Full REV Intelligent AI Tutor

**Status:** To Do  
**Captured:** 2026-08-19  
**Capability fit:** Understand; Guide; Learn; Practise and Test; Prepare for the Exam; Progress and Readiness  
**Authority context:** REV / the AI tutor is already approved as a core part of Revision's product system and first serious product version. This backlog item captures the fuller product capability required to realise that approved direction rather than proposing whether an AI tutor should exist.  
**Initial assessment:** Very high strategic value; central differentiator; likely major retention and premium-value driver; implementation must be cost-controlled and evidence-grounded

### Student problem

Students often need help at the exact point they become confused, stuck, unsure what to revise next or uncertain about what an exam question is asking. Static content and generic chatbots do not have enough context about the learner to provide consistently useful guidance.

Revision's opportunity is for REV to behave as an intelligent tutor that understands the student's subjects, specification, progress, strengths, weaknesses, recent work and upcoming exam context, then uses that context throughout the product.

### Proposed capability

Deliver REV as a persistent, context-aware AI tutor integrated into Revision rather than a standalone generic chat window.

REV should be able to support both direct student questions and proactive guidance.

Examples include:

- explaining a concept when the student says they do not understand it;
- answering questions in the context of the correct qualification, exam board and specification;
- helping a student understand why an answer lost marks;
- giving hints or scaffolding without immediately supplying the answer when learning would benefit from retrieval or reasoning;
- recommending what to revise next using the student's wider evidence picture;
- recognising patterns of weakness across activity rather than reacting only to the latest result;
- connecting progress, upcoming exams and available study time to useful guidance;
- helping with exam technique and answer structure;
- checking understanding conversationally;
- moving naturally between explanation, questioning, practice and recommendation; and
- remembering appropriate learning context over time so the student does not need to repeatedly explain their situation.

### Supportive study-companion capability

The Founder has clarified that FI-003 must realise a **friendly, supportive, empathetic and motivating companion** that is useful on imperfect days, not merely an AI tutor when a student follows a plan. It should help with starting, adapting to explicitly expressed low energy or reduced time, returning after missed revision, preparing calmly for approaching exams and recognising genuine progress.

The normative product/experience contract and bounded learner test scenarios are in `20-brand-and-experience/REV Guidance and Conversation Pattern.md` and `10-product-governance/Core User Journeys.md` (Journey 9A). Preserve the distinction between trusted educational context and student-expressed circumstances; no inferred mood monitoring, unapproved memory collection, compulsory check-in, automated pressure campaign or separate planner is implied.

This clarification strengthens FI-003's future Definition-of-Ready and assurance requirements **without changing its To Do lifecycle state** or authorising production implementation.

### REV should feel embedded in Revision

REV should not behave like an external chatbot bolted onto the app.

It should be capable of understanding the surface and activity the student is currently using, for example a topic, quiz result, exam question, revision plan or progress view, and respond using that context where appropriate.

The experience should make sophisticated intelligence feel simple to the student.

### Proactive intelligence

REV should not wait for every interaction to start with a student prompt.

Where the evidence is strong enough, REV should be able to surface concise, useful interventions such as:

- a recommended next task;
- a warning that an important area remains under-covered;
- recognition that a student has improved enough to shift priority elsewhere;
- a suggestion to move from learning content into exam practice; or
- an adjustment to the student's revision plan because time or evidence has changed.

Proactivity should be useful and restrained, not noisy.

### Memory and learner context

REV should use structured learner context wherever possible rather than relying on unbounded conversational history.

Relevant context may include:

- enrolled subjects, qualification and exam board;
- specification/topic structure;
- coverage state;
- mastery/understanding evidence;
- exam-readiness evidence;
- recent assessments and mistakes;
- identified strengths and weaknesses;
- upcoming assessments and revision-plan priorities;
- student preferences that materially improve learning support; and
- recent conversational context where needed.

This context should be permissioned, explainable where appropriate and governed by Revision's privacy rules.

### Cost-efficient AI architecture principle

A full REV experience should not imply sending the student's entire history and content corpus to a large model on every interaction.

Implementation should minimise AI cost through approaches such as:

- deterministic product logic for tasks that do not need generative reasoning;
- structured learner-state summaries;
- retrieval of only the relevant specification/content/evidence context;
- routing different tasks to appropriately capable/cost-effective models;
- bounded conversation summaries rather than unlimited raw transcript replay;
- caching/reuse where safe;
- precomputed recommendations where appropriate; and
- product-level usage controls that preserve usefulness rather than arbitrary conversation interruption.

The exact architecture remains an engineering decision, but cost efficiency is a product requirement because unrestricted token consumption would undermine the viability of the tutor.

### Conversational modes

REV should ultimately support natural typed conversation and may support spoken conversation where it creates genuine student value and is commercially/technically viable.

Voice should be considered an interaction mode for the same tutor and learner model, not a separate intelligence.

### Guardrails

REV should avoid:

- pretending to know facts about the student that are not supported by data;
- inventing specification or subject content when an authoritative source should be used;
- giving false certainty about grades or exam outcomes;
- completing assessed work in ways that undermine learning or applicable educational integrity rules;
- producing so much explanation that the student becomes more overwhelmed;
- creating dependency by discouraging independent thinking;
- treating one poor result as proof the student is weak overall;
- unsafe or inappropriate behaviour for young users; and
- exposing private learner information unnecessarily to AI providers or other users.

### Dependencies / questions to assess

- structured learner/evidence model maturity;
- authoritative curriculum/content retrieval layer;
- tutor orchestration and model-routing architecture;
- prompt/policy/version governance;
- conversation and learner-memory design;
- safety, safeguarding and privacy controls for users aged 14–18;
- evaluation framework for answer quality, educational usefulness and hallucination risk;
- token/cost budgets and paid-tier allowances;
- latency expectations;
- voice architecture if pursued;
- observability and auditability of AI interactions; and
- fallback behaviour when REV lacks sufficient evidence or confidence.

### Relationship to FI-001 and FI-002

REV is likely to be the intelligence that explains and interacts with the adaptive revision planner in FI-001.

FI-002 may use differentiated REV allowances or premium REV capabilities as part of plan packaging, but the free tier should still expose enough REV value to demonstrate why the intelligent tutor matters. Packaging must not redefine the educational behaviour or truthfulness of REV.

### Promotion / implementation impact

Because the AI tutor already exists in approved product direction, this item should be used to define and sequence the **full implementation** rather than to re-approve the existence of REV.

Before material implementation, review/update at minimum:

- `10-product-governance/Product System Model.md` where fuller behavioural authority is required;
- `10-product-governance/Core User Journeys.md`;
- relevant REV/experience authority under `20-brand-and-experience/`;
- AI, privacy, safeguarding, evidence and educational-integrity authority;
- target system architecture and dedicated REV technical design documentation; and
- assurance/evaluation standards for AI tutoring quality.

---

## FI-004 — Student Confidence Tracking / Confidence Calibration

**Status:** New  
**Captured:** 2026-08-19  
**Capability fit:** Progress and Readiness; Guide  
**Initial assessment:** High measurement and student-value potential; lightweight to capture; must remain distinct from objective readiness

### Student problem

Students do not experience revision only as scores and coverage. They also experience uncertainty about whether they are prepared, and that feeling can materially affect how manageable revision feels.

A student may be objectively improving while still feeling unprepared, or may feel confident despite weak evidence. Revision currently needs a structured way to understand this subjective dimension without confusing it with learning evidence.

### Proposed capability

Capture a student's self-reported confidence about a subject assessment or exam when the relevant subject/assessment context is first established, then invite them to refresh that confidence at sensible intervals or meaningful milestones.

The interaction should be extremely lightweight and use stable wording and a consistent scale so change over time is interpretable.

The system should retain confidence observations as time-series data attached to the relevant subject / assessment context.

### Intended value

Confidence data should support:

- helping the student see how their feeling changes through revision;
- allowing REV to give justified reassurance where evidence is stronger than the student's confidence suggests;
- identifying possible overconfidence where the student's feeling is materially stronger than available learning/readiness evidence;
- understanding whether Revision users become more confident as they prepare;
- adding a subjective student-outcome measure alongside behavioural and learning metrics; and
- creating a potentially valuable product-impact measure for external communication when evidence and claims governance support it.

### Confidence is not readiness

Self-reported confidence must not be presented as mastery, readiness or predicted attainment.

Revision should explicitly preserve the distinction between:

- **how prepared I feel**; and
- **what my revision evidence currently suggests**.

The relationship between those signals may itself be useful.

### MVP hypothesis

A useful MVP could:

1. ask for an initial confidence rating when a student establishes a relevant subject/exam context;
2. persist the response with timestamp and context;
3. ask for a refresh after meaningful elapsed time or revision milestones rather than repeatedly interrupting the learner;
4. show the student simple confidence movement over time where it is useful; and
5. make baseline/latest/change and response-rate measures available for product analytics and Founder/Admin reporting.

Exact scale, prompting cadence and learner-facing visualisation require product design before implementation.

### Measurement relationship

This feature should implement the confidence measures defined in `60-business-operations/Product KPI Framework.md`, including analysis of confidence change and eventual calibration against evidence-backed readiness.

### Guardrails

The feature should avoid:

- implying that confidence proves exam preparedness;
- pressuring a student to report higher confidence;
- asking so often that the prompt becomes noise;
- treating declining confidence as failure;
- creating anxiety through excessive comparison between feeling and performance;
- diagnosing emotional or mental-health conditions; and
- making marketing claims from weak, biased or non-representative samples.

### Dependencies / questions to assess

- stable student-facing question and response scale;
- when baseline is captured: subject enrolment, assessment creation, or both;
- appropriate refresh triggers/cadence;
- relationship to the adaptive revision planner and REV;
- minimum evidence needed before showing confidence/readiness calibration to a student;
- analytics event/data model;
- privacy and safeguarding treatment of subjective learner data; and
- claims-evidence threshold before confidence improvement is used externally.

### Promotion impact

If approved, review and update at minimum:

- `10-product-governance/Product System Model.md`;
- `10-product-governance/Core User Journeys.md` where confidence capture becomes part of setup/progress journeys;
- applicable UX, privacy, safeguarding and claims authority;
- `60-business-operations/Product KPI Framework.md` if measurement rules mature; and
- technical implementation and analytics documentation.

---

## FI-005 — Study-Time Measurement / Active Engagement Telemetry

**Status:** New  
**Captured:** 2026-08-19  
**Capability fit:** Understand; Progress and Readiness; product analytics  
**Initial assessment:** Potentially high measurement value; not required for the adaptive-planner MVP; accuracy and privacy need deliberate design

### Opportunity

Revision may benefit from understanding not only which learning activities a student starts and completes, but approximately how much **active revision time** they spend on those activities.

This could improve:

- planner estimates and future workload recommendations;
- understanding of how much study effort different activities require in practice;
- product metrics describing useful revision time rather than raw visits;
- analysis of the relationship between revision effort and learning outcomes; and
- future REV guidance where actual effort materially differs from planned effort.

### Why this is not a simple timer

Elapsed time between opening and completing an activity is not automatically active study time. A learner may:

- leave the browser tab open;
- switch apps or tabs;
- take a break;
- leave the device unattended;
- read or think without generating interaction; or
- resume an activity later.

Revision must therefore avoid presenting raw elapsed time as precise study time.

### Candidate approach

A later implementation could combine signals such as:

- recommendation click-through / activity start timestamp;
- meaningful interaction events within the activity;
- activity completion timestamp;
- page/tab visibility where technically and legally appropriate;
- inactivity thresholds and pause/resume inference; and
- optional learner correction where a material discrepancy matters.

The resulting measure should be described as **estimated active time** unless and until evidence supports a stronger interpretation.

### Measurement principles

The feature should distinguish at minimum:

- activity offered;
- activity opened/started;
- activity meaningfully engaged with;
- activity completed; and
- estimated active time.

A click must not be treated as completion, and a long elapsed session must not automatically be treated as long productive study.

### Product use

Study-time data should only be surfaced to students where it is genuinely helpful. It must not create surveillance, guilt, streak pressure or a simplistic message that more minutes always means better revision.

The strongest use may be behind the scenes: improving planning assumptions, product analytics and REV's understanding of realistic workload.

### Packaging hypothesis

The underlying telemetry should not be artificially restricted by subscription tier if it is needed for safe, accurate product operation and measurement.

If learner-facing insights based on study-time data later become a feature, packaging across Free / Paid / Premium should be assessed separately through the feature-definition process rather than assumed now.

### Dependencies / questions to assess

- technically reliable start/completion states for activity types;
- inactivity and visibility semantics across desktop/mobile browsers;
- acceptable accuracy threshold and validation method;
- privacy/data-minimisation implications for behavioural telemetry;
- whether estimated active time materially improves planner quality;
- analytics event model and retention policy;
- distinction between in-product activity and revision completed elsewhere; and
- UX wording that communicates estimation rather than false precision.

### Promotion impact

If promoted, review and update at minimum:

- `60-business-operations/Product KPI Framework.md`;
- relevant product/REV authority where time changes recommendation behaviour;
- privacy and student-data authority;
- observability/analytics technical documentation; and
- planner implementation documentation if the estimate becomes a scheduling input.

---

## FI-006 — Initial Course Starting Check / Periodic Knowledge Check-in

**Status:** Ready  
**Captured:** 2026-08-19  
**Capability fit:** Understand; Guide; Practise and Test; Progress and Readiness  
**Approved MVP authority:** `10-product-governance/Product System Model.md` v0.5 and `40-evidence-and-trust/Claims and Progress Governance.md` v0.2 as proposed on PR #156  
**Analysis record:** `10-product-governance/backlog/FI-006 Initial Course Starting Check Analysis.md`  
**History:** Re-entered from superseded PR #57 during foundation stabilisation; renumbered because FI-004 is already allocated.  
**Lifecycle evidence:** Existing approved Understand capability established `To Do`; Definition-of-Ready analysis completed on 2026-08-24; Founder explicitly approved `Analyse → Ready` on 2026-08-24 with `Approve FI-006 Ready`. PR #156 records that approval and the required authority changes.  
**Current assessment:** Human-approved Ready for governed implementation once PR #156 integrates the Ready/authority state into approved `main`; implementation has not started.

### Approved MVP

When a Student has added a supported course and Revision has little or no meaningful course-specific evidence, offer a short low-stakes starting check to improve the first recommendation without pretending to diagnose the whole course.

The MVP:

- normally uses five short assured multiple-choice questions from five distinct high-level course topics, broadly spread over canonical course order;
- uses fewer questions where fewer distinct eligible topics exist rather than padding the check with repeated shallow questions;
- retains explicit **starting-check / directional evidence provenance** rather than storing the answers as indistinguishable ordinary Practice evidence;
- shows no learner-facing diagnostic percentage, mastery label or readiness score;
- treats a correct sampled answer only as that item being answered correctly, not proof of topic strength;
- treats an incorrect sampled answer as a provisional reason to investigate that area, not a durable weakness label;
- uses deterministic, testable first-recommendation selection;
- lets partial, skipped, interrupted or no-eligible-question states fall back safely to a deterministic useful course activity rather than generic Home;
- keeps REV explanatory rather than scoring-critical; and
- is foundational across Free, Paid and Premium.

### Evidence-strength rule

**Starting-check evidence may influence what Revision recommends investigating first, but it must not by itself create or increase coverage, understanding/mastery/proficiency, readiness, grade or on-track claims.**

Starting-check evidence must not count toward ordinary readiness thresholds. Later normal Learn, Practice and exam evidence may confirm, weaken or overturn the initial directional signal.

### Deterministic first recommendation

For MVP:

1. consider sampled topics answered incorrectly;
2. where one or more exist, choose the earliest such topic in canonical course order;
3. otherwise choose the earliest eligible course topic without stronger normal evidence, falling back to the earliest eligible course topic;
4. route directly into a supported useful starter activity for that topic; and
5. explain the result as an early starting point, not a judgement of ability.

### Deliberate exclusions

- periodic/repeated check-ins;
- adaptive computerised testing;
- AI-generated diagnostic questions;
- comprehensive syllabus diagnosis;
- learner-facing diagnostic score/percentage;
- mastery/proficiency labels from the check;
- grade prediction;
- confidence self-rating; and
- a separate diagnostic question-authoring pipeline.

### Implementation boundary

FI-006 is **Ready**, not `In Progress`. Production implementation must follow the Governed Implementation Workflow from then-current approved `main`, update evidence/readiness technical documentation and assurance coverage, and prove that directional starting-check evidence cannot enter normal coverage/mastery/readiness calculations. Because the feature touches shared educational evidence/readiness behaviour, implementation is Level 3 — High risk under the Testing & Assurance Standard.

---

## FI-007 — Assisted / AI Exam-Answer Marking

**Status:** In Progress — **bounded synthetic engineering only** (Founder Ready approved 30 November 2026); public/calibrated FI-007 remains Analyse.  
**Captured:** 2026-08-20  
**Capability fit:** Practise and Test; Prepare for the Exam; Progress and Readiness  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** High strategic fit and competitive importance; marking reliability and evidence confidence are the critical constraints  
**Current lifecycle note:** [Founder Engineering Ready decision](https://github.com/lhanson-dev/revision/issues/706#issuecomment-7291947055) follows merged PR #871. Only the two exact Business question versions and isolated synthetic engineering scope are In Progress. Actual learner processing remains disabled pending the separate activation decision and integration assurance. No public marking Ready, no general access change.

### Opportunity

Competitors increasingly provide automated feedback on written exam answers. Revision currently asks learners to self-assess written work against marking guidance. A trustworthy assisted-marking capability could evaluate an answer against the correct specification, question, mark allocation, assessment objectives and governed marking guidance, then explain where marks were earned or lost.

The strongest value is not the mark alone. The result could update the learner evidence model and feed the wider Revision loop:

`answer → feedback/marking evidence → AO/topic weaknesses → readiness → planner → REV → next action`

### Guardrails / questions

- automated marking must not claim examiner-level certainty unless validated;
- confidence and marking method must remain explicit in the evidence model;
- hallucinated mark-scheme criteria are unacceptable;
- evaluation needs representative real responses and human-reviewed benchmark marking;
- appeal/review behaviour is needed where confidence is low; and
- AI cost, latency, safeguarding and educational-integrity implications require design.

### Promotion impact

If promoted, review assessment/evidence authority, Claims and Progress Governance, REV behaviour, AI evaluation requirements, content/mark-scheme provenance, technical architecture and assurance coverage.

---

## FI-008 — Assured Subject / Qualification Catalogue Expansion

**Status:** New  
**Captured:** 2026-08-20  
**Capability fit:** Understand; Learn; Practise and Test; Prepare for the Exam  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Essential scaling programme; breadth must not outrun educational assurance

### Opportunity

Major competitors support far broader subject, qualification and exam-board catalogues than Revision's current assured pilot. Revision needs enough breadth to become a credible multi-subject student product while preserving its content assurance model.

Catalogue expansion should use the existing Content Factory and governed course/component classification rather than create subject-specific product forks.

### Guardrails / questions

- prioritise subjects/boards using user demand, exam population, content cost and strategic learning value;
- do not publish shallow or weakly assured content merely to increase subject count;
- ensure each course can participate meaningfully in the evidence/planner loop, not just display notes; and
- distinguish catalogue roadmap from individual content-pack production state.

### Promotion impact

Likely impacts product/content roadmap authority, content operations, source/coverage registers, Content Factory capacity planning and assurance reporting. This candidate does not itself approve a particular subject sequence.

---

## FI-009 — Adaptive Retrieval / Spaced Repetition

**Status:** Ready — **Founder-approved bounded Gate B Ready, 29 October 2026; effective on PR #711 merge**  
**Captured:** 2026-08-20  
**Capability fit:** Guide; Practise and Test; Progress and Readiness  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Strong strategic fit because Revision already holds the evidence and planning context needed to resurface material intelligently

### Opportunity

Move beyond presenting a static flashcard set. Revision could decide when specific knowledge is worth checking again using recall performance, recency, evidence confidence, topic importance, exam proximity and competing priorities.

The desired experience is closer to “these are the seven things worth checking again today” than “open your flashcards”.

### Guardrails / questions

- scheduling should be deterministic/testable where practical;
- self-rated flashcard evidence must not be treated as equivalent to stronger objective evidence;
- resurfacing should not create endless task debt or repetitive busywork; and
- the interaction should integrate with the wider adaptive plan rather than run a competing scheduler.

### Promotion impact

Review Product System Model, Adaptive Revision Planning, evidence/recency rules, learning UX and technical planner/retrieval documentation.

---

## FI-010 — Weakness-Driven Targeted Tests

**Status:** Ready — **Founder-approved bounded Gate B Ready, 29 October 2026; effective on PR #711 merge**  
**Captured:** 2026-08-20  
**Capability fit:** Guide; Practise and Test; Progress and Readiness  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** High fit if tests are curriculum-grounded and generated/selected from evidence rather than generic AI question generation

### Opportunity

Create a targeted practice test from the learner's current evidence gaps, weak topics, stale evidence or exam-readiness needs. Revision should be able to explain why each area was selected and use the resulting evidence to update future recommendations.

### Guardrails / questions

- question selection/generation must stay aligned to the correct specification and assessment expectations;
- test composition must not overreact to one anomalous result;
- generated questions require factual/assessment-quality assurance; and
- the feature should complement the Exam Simulator rather than blur targeted practice with full-paper readiness.

### Promotion impact

Review assessment authority, content-generation assurance, Product System Model, REV role and technical question-selection architecture.

---

## FI-011 — Misconception Recovery / Wrong-Answer Mode

**Status:** Ready — **Founder-approved bounded Gate B Ready, 29 October 2026; effective on PR #711 merge**  
**Captured:** 2026-08-20  
**Capability fit:** Learn; Practise and Test; Guide  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Useful practice pattern; should solve misconceptions rather than merely repeat failed questions

### Opportunity

Give learners a focused way to revisit answers they previously got wrong or areas showing repeated misconception patterns. The mode should explain the issue, provide an appropriate retry or related question, and recognise improvement when later evidence supports it.

### Guardrails / questions

Avoid rote repetition of remembered answer choices, punitive “mistake lists”, and treating every isolated wrong answer as a persistent weakness.

### Promotion impact

Review practice UX, evidence recency/corroboration rules, REV explanation behaviour and question-bank requirements.

---

## FI-012 — Exam-Soon Focused Review Mode

**Status:** New  
**Captured:** 2026-08-20  
**Capability fit:** Guide; Prepare for the Exam; Progress and Readiness  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Potentially useful learner-facing mode, but must build on the existing capacity-constrained planner rather than create panic-driven “cramming” mechanics

### Opportunity

When an assessment is close, provide a deliberately focused review experience that concentrates limited remaining time on high-value retrieval, weak evidence and exam practice. It should use the planner's existing understanding of realistic capacity and explicitly acknowledge when not everything can be covered.

### Guardrails / questions

No countdown pressure, shame, all-night-study encouragement, false mark promises or simplistic “cover everything fast” behaviour.

### Promotion impact

Likely changes Adaptive Revision Planning, core journeys, REV behaviour, tone/experience guidance and planner UX.

---

## FI-013 — Past Paper and Mark Scheme Library

**Status:** New  
**Captured:** 2026-08-20  
**Capability fit:** Prepare for the Exam; Practise and Test  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Valuable exam-preparation breadth; provenance, permissions and integration with the evidence model matter more than raw document count

### Opportunity

Provide a searchable course/paper-aligned library of permitted past papers, mark schemes and related official assessment material, with routes into timed practice or supported review where licensing and source terms allow.

### Guardrails / questions

- use official/source-permitted material only;
- preserve paper/version/year identity;
- do not imply content ownership where Revision is linking to third-party official sources; and
- decide which interactions can legitimately create readiness evidence.

### Promotion impact

Review content provenance/licensing, Course Content and Assessment Component Placement, exam-prep UX, storage/linking architecture and content assurance workflows.

---

## FI-014 — Selective Video and Audio Learning

**Status:** To Do  
**Captured:** 2026-08-20  
**Capability fit:** Learn  
**Authority context:** Multiple learning formats, including video and audio where useful, are already anticipated by `Scope and Capability Taxonomy.md`.  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Useful format expansion, but not a strategy to compete on library size

### Opportunity

Introduce short video, animation, worked-example audio or podcast-style revision where the format materially improves understanding, accessibility or engagement. Content should remain specification-linked and capable of feeding naturally into retrieval/practice.

### Guardrails / questions

Prioritise concepts where visual/audio explanation adds value; avoid expensive long-form content production for its own sake; provide transcripts/captions and accessible alternatives.

### Promotion impact

Review content schema/Content Factory, accessibility standards, media hosting, content assurance and learning UX.

---

## FI-015 — Learner Uploads → Personal Study Materials

**Status:** New  
**Captured:** 2026-08-20  
**Capability fit:** Learn; Practise and Test  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Attractive convenience feature but weaker strategic fit and significant truth/provenance risk

### Opportunity

Allow a learner to upload or paste their own notes/materials and generate private study aids such as summaries, flashcards or practice questions.

### Critical boundary

Learner-provided material is **not authoritative curriculum truth**. Generated assets based on uploads must not silently alter specification coverage, mastery or readiness unless validated through appropriate evidence and grounded content.

### Guardrails / questions

Privacy, copyright, malicious/unsafe uploads, age-appropriate file handling, AI cost, factual-error detection and clear separation from governed Revision content all require design.

### Promotion impact

Would require product authority, privacy/data-retention rules, upload security standards, AI/content provenance rules and dedicated technical architecture.

---

## FI-016 — Offline / Downloadable Study

**Status:** New  
**Captured:** 2026-08-20  
**Capability fit:** Learn; Practise and Test; accessibility/convenience  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Useful convenience and resilience capability; low differentiation relative to core intelligent loop

### Opportunity

Support selected revision material or activities for low-connectivity/offline use, potentially through downloads or cached experiences.

### Guardrails / questions

Evidence synchronisation, stale content, entitlement enforcement, sensitive local data and cross-device conflict behaviour need explicit design.

### Promotion impact

Would affect architecture, security/privacy, content distribution, entitlement behaviour and offline assurance strategy.

---

## FI-017 — Native Mobile Applications

**Status:** New  
**Captured:** 2026-08-20  
**Capability fit:** Cross-cutting experience/distribution  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Potential later retention/distribution investment; not required to prove Revision's core proposition while responsive web can provide a strong mobile experience

### Opportunity

Consider native iOS/Android applications if evidence shows meaningful benefits in engagement, notifications, offline use, device capabilities, performance or acquisition that justify the additional platform cost.

### Guardrails / questions

Avoid creating three divergent product runtimes, inconsistent accessibility, duplicated release burden or app-only product behaviour without a clear strategic case.

### Promotion impact

Would require a material architecture decision/ADR, release/deployment changes, security/privacy review, mobile design authority and multi-platform assurance.

---

## FI-018 — Teacher / Classroom Tools

**Status:** Parked  
**Captured:** 2026-08-20  
**Capability fit:** Potential future adjacent market/distribution  
**Authority conflict:** Current first-release scope explicitly excludes teacher lesson planning and a general-purpose school LMS.  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Competitively relevant but intentionally parked until the direct-to-student personalised revision proposition is proven

### Opportunity

Competitors offer teacher test builders, assignments, class monitoring and progress tools. A later Revision teacher surface could potentially support learner coaching or distribution without becoming an LMS.

### Boundary

This item is captured for traceability, not as permission to enter classroom-management scope. Any future promotion must explicitly resolve the scope boundary and show how teacher value strengthens rather than dilutes the student system.

### Promotion impact

Would require Founder-approved change to product scope, target audience/journeys, privacy/safeguarding model, account/relationship model, commercial strategy and technical architecture.

---

## FI-019 — Predicted / Forecast Exam Practice

**Status:** New  
**Captured:** 2026-08-20  
**Capability fit:** Prepare for the Exam  
**Research:** `research/Competitor Feature Gap Analysis - 2026-08-20.md`  
**Initial assessment:** Potentially attractive exam-season product, but high trust/claims risk and easy to over-market

### Opportunity

Explore forecast-style practice papers designed from specification coverage, known assessment structure and defensible topic/skill analysis. The educational value would need to come from realistic practice, not a promise that Revision can know the real paper in advance.

### Guardrails / questions

- never imply access to confidential exam content;
- avoid presenting speculative topic predictions as certainty;
- do not introduce a grade guarantee without a separate, exceptionally strong evidence and legal case;
- clearly distinguish official past papers, Revision-authored mocks and forecast practice; and
- evaluate whether this actually improves preparation versus stronger targeted/exam-simulator work.

### Promotion impact

Would require evidence/claims review, content and assessment governance, marketing claims approval, legal/trust review and clear learner-facing provenance.

---

## FI-020 — Learner Courses and Course Membership

**Status:** In Progress  
**Captured:** 2026-08-22  
**Capability fit:** Understand; Guide; Learn; Practise and Test; Prepare for the Exam; Progress and Readiness  
**Approved direction:** `Courses` replaces `Subjects` as the fourth learner-wide destination; Courses shows the authenticated learner's saved course set and provides Add Course; the active Courses branch exposes those saved courses directly.  
**Analysis record:** `10-product-governance/backlog/FI-020 Learner Courses and Course Membership Analysis.md`  
**Authority change:** `10-product-governance/Global Learner Navigation.md` v0.8 and `10-product-governance/Information Architecture.md` v1.0 were integrated through PR #129.  
**Lifecycle evidence:** Founder approved the product direction on 2026-08-22 (`New → To Do`), analysis completed all applicable Definition-of-Ready criteria with no blockers, and the Founder explicitly approved `Analyse → Ready` on 2026-08-22. PR #129 then merged the approved authority/readiness state into `main` as `1b2967e262086ba90898fb7b9a60cfa883f9dd16`. Governed implementation subsequently began on PR #130, recording `Ready → In Progress`.  
**Implementation evidence:** PR #130 on `feature/fi-020-learner-courses-implementation`; canonical `/app/` runtime; `docs/technical/Learner Courses Implementation.md`; forward migration `20260822193800_add_learner_courses.sql`; `courses-v1` production-readiness contract candidate.  
**Current assessment:** Approved MVP is implemented on the governed branch and remains In Progress while exact-head assurance, production backend enablement, Founder merge approval and production path-to-live evidence are outstanding. Persistence remains foundational learner programme context and is not tier-gated.

### Approved MVP

- learner-wide navigation is **Home / Plan / Progress / Courses**;
- Courses page displays only the learner's active/saved supported courses;
- Courses page provides a clear **Add Course** action;
- active Courses navigation lists the learner's saved courses directly;
- only the selected course expands into applicable Overview / Learn / Practice / Exam Prep / Progress sections;
- Subject remains academic/catalogue metadata and may organise Add Course discovery but is not a required everyday learner navigation hop;
- authenticated course membership is persisted and duplicate-safe;
- learners can remove a course with confirmation;
- removing membership never deletes historic learning evidence;
- Home, Plan, global Progress and learner-wide REV context use only active learner courses;
- existing learners receive a bounded compatibility transition rather than unexpectedly losing current programme access;
- canonical learner-facing course routing moves to `#/courses`, with prior subject-first deep links retained as compatibility inputs during migration; and
- unavailable saved course IDs fail safely and surface as integrity exceptions rather than silently mapping to other content.

### Commercial boundary

Course identity and course management are foundational product truth for **Free, Paid and Premium**. FI-020 does not introduce course-count paywalls or an upgrade mechanism.

### Implementation / production boundary

PR #130 implements the Founder-approved Ready scope in the canonical learner runtime and aligns persistence, routing, active-programme filtering, measurement, technical documentation and cross-layer assurance. The production database must expose the forward-safe `courses-v1` readiness contract before the frontend candidate may be released.

FI-020 remains **In Progress** until PR #130 receives its own explicit Founder merge approval, merges through the governed current-`main` path, and the resulting production revision passes backend readiness, deployment, smoke and durable `revision/path-to-live` evidence. Only then may this register move FI-020 to **Live**.

---

## FI-021 — Student First-Use Onboarding / GJ-01

**Status:** Live  
**Captured:** 2026-08-23  
**Capability fit:** Understand; Guide; Learn; Practise and Test  
**Approved direction:** Founder-reviewed GJ-01 takes a newly registered Student from primary-experience selection through one exact saved course, a cautious starting signal, a useful first activity and feedback before meaningful Student Home. PR #155 promotes this sequence into `10-product-governance/Core User Journeys.md`.  
**Analysis record:** `10-product-governance/backlog/FI-021 Student First-Use Onboarding Analysis.md`  
**Implementation evidence:** PR #163; `docs/technical/Student First-Use Onboarding Implementation.md`; exact merged production revision `8ccf0e14c8d88954d6f942a3d2b085971fe21af0`; governed deployment run `32815982121` / Pages run #123.  
**Lifecycle evidence:** Founder instruction after PR #154 records `New → To Do → Analyse`. The Definition-of-Ready analysis was refreshed against approved `main` on 2026-08-24 after PR #156 integrated FI-006's human-approved starting-check evidence contract. All substantive readiness criteria passed with no blocking decisions. On 2026-08-24 the Founder explicitly approved `Analyse → Ready` with `Approve FI-021 Ready`. Governed implementation then began from approved `main` `4ad4d1d632d0fb7ee8a752c0ebff7335d5de5c04` on PR #163, establishing `Ready → In Progress` while preserving the prior Ready approval. On 2026-08-25 the Founder explicitly approved merge of PR #163. Exact PR head `d8971ed83d49e96106c1eed70eb0e8de97908f8d` passed Revision CI #966 and the Founder Approval Gate, PR #163 merged to `main` as `8ccf0e14c8d88954d6f942a3d2b085971fe21af0`, post-merge Revision CI #967 succeeded, and governed deployment run `32815982121` passed release lineage, production backend readiness, build, GitHub Pages deployment, production smoke and durable `revision/path-to-live = success`, establishing `In Progress → Live`.  
**Current assessment:** **Live** on the canonical production runtime. Eligible new Students are routed through the approved GJ-01 first-use path before normal Home, while established accounts retain the compatibility bypass. The journey remains foundational across Free, Paid and Premium; Parent/Teacher onboarding, subscription conversion and the full REV Tutor remain deliberately outside FI-021.

### Ready-scope summary

- post-auth Student / Parent / Teacher primary-experience routing with only Student enabled initially;
- durable Student experience/onboarding completion state with bounded existing-account bypass;
- one exact supported saved course using FI-020 learner-course membership, not a parallel onboarding course model;
- FI-006 short starting check using directional evidence that cannot create coverage/mastery/readiness/grade claims by itself;
- deterministic first recommendation and skip/partial/no-question fallback into useful course work rather than generic Home;
- direct route to an exact supported Learn/Practice activity, useful feedback and then meaningful Student Home;
- foundational behaviour across Free, Paid and Premium with no onboarding paywall or conversion mechanism; and
- bounded journey telemetry, Founder assurance, responsive/accessibility requirements and cross-layer test expectations.

### Production state

FI-021 is **Live** on the canonical production runtime. Exact-head CI, the Founder approval gate, post-merge CI, production backend readiness, Pages deployment, production smoke and durable path-to-live all succeeded for the merged revision `8ccf0e14c8d88954d6f942a3d2b085971fe21af0`. Future material behaviour changes must follow the governed feature/change workflow and preserve the approved GJ-01, FI-020 course-persistence and FI-006 evidence boundaries unless those authorities are deliberately changed.

---

## FI-022 — Learner Plan State Foundation

**Status:** Live  
**Captured:** 2026-08-24  
**Capability fit:** Commercial/account foundation; cross-cutting learner plan context  
**Approved authority:** `10-product-governance/Pre-Commercial Subscription Foundation.md`  
**Analysis record:** `10-product-governance/backlog/FI-022 Learner Plan State Foundation Analysis.md`  
**Lifecycle evidence:** Founder direction on 2026-08-24 established `New → To Do`; active Definition-of-Ready analysis moved FI-022 to `Analyse`; the complete assessment passed with no blockers; and the Founder explicitly approved `Analyse → Ready` with `Approve FI-022 Ready`. PR #157 integrated that Ready authority/lifecycle package into approved `main` as `477f49133be9a7d027bc0e25ae03be19e3cf254d`. Governed implementation then began from that exact approved `main` on PR #159, establishing `Ready → In Progress`. The Founder explicitly approved merge of PR #159 on 2026-08-24; exact head `b197f82f9a805ac407cc944e3a4914f37e8234a6` passed Revision CI #940 and the Founder Approval Gate, and PR #159 merged as `df7d9b520fec60d4b804c49dfc2c441498f37b99`. Production workflow run `32755286006` then passed governed release lineage, `plan-state-v1` backend readiness, build, GitHub Pages deployment, production smoke and durable `revision/path-to-live = success`, establishing `In Progress → Live`.  
**Current assessment:** **Live**. The bounded pre-commercial learner-plan foundation is operational in production with durable plan identity, automatic Free defaulting, protected manual assignment, auditable provenance, central all-access resolution and Level-3 database/security assurance. Real commercial entitlements and billing remain deliberately deferred to FI-002.

### Approved bounded foundation

- durable Student plan state: `free | paid | premium`;
- every new Student defaults to Free automatically;
- existing Students receive a bounded Free compatibility default;
- a protected Founder/Admin operation can manually assign Free, Paid or Premium for testing;
- assignment state is durable and auditable;
- one central plan/entitlement-resolution boundary is used rather than scattered plan-name checks;
- during core Student-product development, **Free = Paid = Premium = full current core Student access**;
- missing/invalid plan state fails safely to Free/full-current-core while surfacing an integrity condition; and
- learner plan state remains separate from educational evidence, Admin authorization, payer identity, supporter permission and primary-experience routing.

### Deliberate exclusions

FI-022 does not include Stripe, checkout/payment collection, invoices/customer portal, real paid contracts, payer/supporter linking, Parent subscription views, paywalls, upgrade prompts, differentiated allowances, cancellation/renewal/failed-payment/refund lifecycle or final customer-facing tier names. Those remain FI-002 responsibilities.

### Production state

FI-022 is **Live** on the canonical production runtime. Production Supabase exposes the `plan-state-v1` readiness contract and the protected `learner-plan-operations` function, while the merged application revision `df7d9b520fec60d4b804c49dfc2c441498f37b99` has successful backend-readiness, Pages deployment, production-smoke and durable path-to-live evidence. Future material changes to this foundation must follow the governed feature/change workflow; differentiated paid access remains an FI-002 change rather than an FI-022 extension by implication.

---

## FI-023 — Returning Student Home v3 command centre

**Status:** Live — PR #601 merged and governed production path-to-live verified on 2026-10-12  
**Captured:** 2026-10-10 (Founder-selected Home v3 visual direction and approval to begin preparation)  
**Capability fit:** Guide; Plan; Progress and Readiness; course/activity discovery  
**Analysis and readiness record:** [FI-023 Returning Student Home v3 Analysis.md](FI-023%20Returning%20Student%20Home%20v3%20Analysis.md)  
**Founder-approved normative contract:** `10-product-governance/Returning Student Home Experience.md` v1.3, integrated into approved `main` through Founder-approved PR #595 (merge `ad08032331d9c2b322fd9f7297c4723414517cf5`).  
**Visual reference:** Founder-selected Claude Home v3 frozen version `v1791470408875449` and associated uploaded handoff; prototype evidence is not product authority.

### Student need and intended scope

Make Home the learner-wide starting point for both guided and independent students: one accurate REV recommendation with direct Start; today's actual plan; distinct upcoming mock/official exam dates; a truthful compact three-measure Progress overview; active courses; and concise explanation/navigation for Learn, Practice, Exam Prep, Plan, Progress and Courses.

Use the current approved consolidated learner visual system and shared programme/evidence/assessment/navigation data; do not copy prototype CSS, create a second design system, change planning priorities for visual consistency, or add a new inline conversational answer UI. No new exam-date schema, predicted grade, content, Admin redesign or subscription tier differences belong in this slice.

### Lifecycle evidence and current blockers

After approving preparation and review on 2026-10-10, the Founder explicitly approved `Analyse → Ready` by replying **“Approve”** to the immediately preceding **“Approve FI-023 Ready”** request on 2026-10-10. The 17-point analysis and the Home v1.3 authority contract are recorded in PR #595. This approval does not authorise PR merge, production-code implementation before Home v1.3 enters main, or any release.

Technical analysis on current main confirmed that Plan already owns correct completion and minute aggregates, the shared REV panel accepts a Home draft, the Plan screen owns exam-date management, and course-section eligibility is centrally defined. Bounded implementation tasks (one-submit REV handoff, Plan-owned exam-manager deep link, independent Home section errors) are identified rather than left as product decisions. The analysis record lists all 17 Definition-of-Ready criteria, measurement, risks and acceptance requirements. Recheck current main and concurrently merged first-use/design changes before implementation.

**Production completion evidence (12 October 2026):** Founder approved merge of PR #601 on exact head `e517b420ee3920df0797f2bc5376ccebb8a6aece` after all required CI checks passed (`Revision CI` #38251769839). The required exact-head Founder approval status succeeded and PR #601 merged as `b405f52b21e61517e4ff16786b2513d93aef617b`. Production workflow #38254172559 then passed governed release lineage, backend readiness, build, Pages deployment and production smoke; that exact merge commit has durable **`revision/path-to-live = success`**. These combined checks establish FI-023 **In Progress → Live** on the canonical signed-in learner Home `/revision/app/#/home`. Approved Home phone/desktop Light/Dark digests were retained, and technical/feature/assurance records are aligned in a subsequent documentation-only PR. There is no new database migration, AI engine, entitlement gate or independent Home route. Optional real-learner exploratory usability feedback is follow-up improvement work, not an unproven release prerequisite.


**FI-001 R2 delivery continuation (14 October 2026):** R2a PR #629 merged `c227f91934cf7e078335adc19a5ae34b16897535`; production path-to-live #38589514099 passed. This delivers a non-UI programme-domain foundation, **not** the full learner-visible R2 capability. R2b Plan presentation and bounded accepted-session I/O are being implemented on a separate governed branch; R2c shared Home/REV and full twelve-oracle assurance follow. R2 remains **In Progress** overall until the full student-facing capability passes production assurance. Existing R1-11 remains Partial under #621. R3–R5 are not Ready.


**FI-001 R2 continuation (14 October 2026):** R2b PR #630 merged as `9d119f829fb22c7e9db9fb75b02b0b34aa8d78da`; [governed production release #38622989882](https://github.com/lhanson-dev/revision/actions/runs/38622989882) passed. Learners can now see the coarse full-exam Plan horizon, but full R2 remains **In Progress**. The bounded R2c implementation candidate consolidates the common Home/Plan/REV 14-day detailed recommendation and 60-date accepted-commitment lookahead, isolates distant visible bookings from today's choice, adds evidence-backed earliest-eligible-exam weekly focus context and expands cross-route assurance. This is **not** approval to merge R2c or promote R2 Live; an exact-head green CI, final 12-oracle assessment, explicit Founder PR approval and production proof are still required. R1-11 remains Partial on #621. R3–R5 and FI-009/010/011/012 are not Ready and remain excluded.


**FI-001 R2 weekly usefulness defect — 14 October 2026:** Following production-verified #631, the Founder observed that Plan's 35-week outlook repeated course/exam text without answering which topics to study. The implemented R2a–R2c horizon was Live, but the R2 weekly learner-value acceptance outcome was **not met**. Do not label FI-001 R2 fully delivered based solely on merged PRs or green tests. The bounded governed correction adds topic-level rotating priorities, constrained by verified R1 assets and existing weekly time, without inventing booked sessions or adopting R3 optimiser. It is **In Progress**, pending exact-head CI, learner-visible/browser and Founder approval. Independent FI-009–012 and R3–R5 Ready gates remain unchanged; R1-11 remains Partial under #621.

### FI-001 programme-first reset — new Analyse proposal (15 October 2026)

The Founder renewed the core exam-backwards intelligent preparation proposition after observing that released #632 weekly topic rotation is not a real preparation strategy. A dated source/code review on approved main `fd8565838db8fc27cbf359fc86d846e9ab11fda5` found a mismatch between long-standing `Adaptive Revision Planning.md` authority and bounded R1/R2 delivery. The weekly-focus selector varies displayed candidate topics but does not derive a coherent paper/skill/evidence/workload preparation path. This is a **learner-value acceptance failure, not a retroactive statement that historical CI failed**.

New **FI-001 programme-first enhancement = Analyse; NOT Ready, In Progress or Live**. Proposed scope and gates: [Readiness analysis](FI-001%20Intelligent%20Programme%20Reset%20Readiness%20Analysis.md), [13 learner-value scenarios](FI-001%20Programme%20Value%20Scenarios.md), [target technical design](../../docs/technical/Intelligent%20Exam-Backwards%20Planner%20Target%20Architecture.md). Its minimum deliverable is real full-horizon requirements/treatments/capacity-aware priorities and linked Day/Week/Month/Home/REV, not topic rotation. Bounded R2 approval and prior released capabilities remain historically real; R3–R5 and FI-009/010/011/012 **retain their existing not-Ready states**, and this proposed reset grants no special modes or automatic production implementation. A separate Founder `Analyse → Ready` decision is required after the governance PR merges. R1-11 remains Partial (#621).

**FI-001 Programme-First reset human Ready and development start (15 October 2026):** Founder approved the new [DoR](FI-001%20Intelligent%20Programme%20Reset%20Readiness%20Analysis.md) after PR #633 merged; [durable decision receipt](https://github.com/lhanson-dev/revision/pull/633#issuecomment-6188330812). Reset scope is **Ready**, with governed implementation now **In Progress** on draft [PR #637](https://github.com/lhanson-dev/revision/pull/637) (not merged/Live). First slice aims to replace independent weekly topic rotation with paper- and evidence-linked whole-programme objectives and the shared Day/Home/REV next action, plus explicit capacity limits and student-value oracles. This does not approve merging #637, override educational-integrity policy or make FI-009–012 Ready. Keep `PLN-VALUE-01` unresolved until complete scenario/usability proof; preserve existing R1-11 Partial #621.


### 29 October 2026 — FI-001 Gate B human-approved Ready

The approved R2/programme-first planner is Live only to its previously verified scope. Issue #694 records the remaining failed learner outcome. [FI-001 Gate B Evidence-Led Learner Loop Readiness Analysis](FI-001%20Gate%20B%20Evidence-Led%20Learner%20Loop%20Readiness%20Analysis.md) proposes **one limited existing-authored-content B1–B4 programme**: B1 exact assessed skill evidence (#704), B2 valid repair and independent recheck (#705) using bounded FI-009/010/011, B3 FI-001 R3 remaining workload/capacity through real papers, B4 signed-in student acceptance. The Founder **explicitly approved** PR #711 and the combined bounded Gate B/R3 + FI-009/010/011 Ready decision in the Revision project conversation on 29 October 2026, recorded in [PR #711 comment #6505412020](https://github.com/lhanson-dev/revision/pull/711#issuecomment-6505412020). The lifecycle change takes effect when PR #711 merges into approved main. FI-012 stays New; later implementation PR merges require separate explicit Founder approval.
