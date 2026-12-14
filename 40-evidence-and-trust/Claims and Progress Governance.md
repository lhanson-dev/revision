# Claims and Progress Governance

**Status:** Draft authority candidate — v0.4. The sections marked *Learner v2.1* are Founder-approved (decisions of 1 October 2026, effective on merge of the design-system v2.1 PR; record in `docs/design/decisions/2026-10-01-learner-redesign-v2.md`).  
**Purpose:** Define what Revision may and may not claim about student progress, understanding, mastery, exam readiness, estimated grades and whether a student is on track.

## Core principle

Revision must explain progress in ways that are useful, evidence-based and understandable.

The product must not turn activity into achievement, confidence into certainty, or limited evidence into strong claims about grades or readiness.

Any important learner-facing judgement should make clear what it means, what evidence supports it and what the student should do next.

## Learner v2.1: the three measures, status labels and readiness

*Learner v2.1, Founder-approved 1 October 2026.*

### The three measures

Progress is shown as **three separate measures, never one blended percentage**:

1. **Topics covered** (x of y): the coverage signal. It replaces the learner-facing word "Reviewed" and keeps the meaning set out in sections 4 and 11 below: it is a record of meaningful encounter, not understanding and not an achievement score. How a topic counts as covered is defined in the data layer and must obey section 4.
2. **Understanding**: a stacked bar showing how many topics are at each status, with text labels, for example "1 got it · 2 nearly there · 1 needs work · 6 not started".
3. **Exam readiness**: only ever an engine-produced value, or "Not enough evidence yet" plus what would unlock it.

Course Progress and the global Progress page use the same three measures and the same names. Every progress screen opens with a plain summary sentence and one next action before any numbers. "How this is worked out" is an optional disclosure of no more than three plain sentences. The learner-facing bands Low / Medium / Good (Topic Knowledge) and the "Building" readiness state are retired from learner-facing copy in favour of the labels below.

### Status labels

Five fixed labels, always shown as an icon plus text, never colour alone:

| Label | Meaning | Colour |
| --- | --- | --- |
| Got it | Evidence says the topic is secure | Teal |
| Nearly there | Developing | Yellow |
| Needs work | Needs attention. A "look at this", never error red | Coral |
| Just started | Not enough evidence yet, but at least one answer in the topic | Neutral |
| Not started | No answers in the topic | Neutral |

- Yellow means **Nearly there** only. Dates and "coming up" are neutral text with a clock icon.
- No new thresholds are invented for the labels: they come from the readiness engine's existing states. **Mapping (Founder-confirmed 1 October 2026):** the engine's topic knowledge bands good, medium and low map to Got it, Nearly there and Needs work; the not-enough-evidence band maps to Just started when the student has answered anything in the topic, otherwise Not started.
- **Just started versus Not started** is decided by whether the student has any answers in the topic, not by the evidence threshold.

### Exam readiness: no predicted grade

For the learner app launch, no predicted grade (for example "Grade 6–7") is shown until the Founder decides the format and the engine supports it (open item). This narrows section 2 below for now: the permission to give an estimated grade where evidence supports it remains the long-term rule, but it is not used in the learner app until that decision is made.

### Examiner checklist ("What examiners look for")

- Points tick automatically as the student's answer covers each one.
- It is labelled as **a guide to what examiners look for, never a mark or predicted grade.**
- It is shown in practice mode only and **hidden during timed mock papers.**
- The points come from the **approved mark scheme content**, never invented by a model.
- Students can see **why each point ticked.**
- **Release gate:** before it goes live, it is tested against a set of real marked answers to check it ticks the right points. Until the gate passes it stays behind a switch that is off. Who supplies the marked answers is an open Founder item.

### Quick check

A Quick check is unscored. It never changes status, Topics covered or readiness (see `Educational Treatment System.md`).

### Practice confidence

In scored Practice the student says how sure they are (Guessing, Fairly sure, Certain) before an answer is checked. It is evidence about the student's own certainty, not a mark. A right guess counts for less than a right answer the student was sure of; a certain but wrong answer is treated as the gap most worth closing. The status shown is still only what the readiness engine says. Full rule: `10-product-governance/Adaptive Revision Planning.md` section 9.

### Honest data

No number, date, name or topic is hard-coded from mockups or sample content. Coverage, understanding and readiness stay separate. Each screen shows its set-up empty state until that screen has real data, then switches to the real view; there is no global "three sessions" rule.

## Learner-facing progress hierarchy

Revision should distinguish the learner's **content exposure** from their **demonstrated performance**.

### Reviewed (learner-facing name: Topics covered)

`Reviewed`, shown to learners as **Topics covered** (Learner v2.1), is a secondary orientation signal answering:

**How much of the relevant learning material have I meaningfully been through?**

It may be shown as a topic/course proportion or count where the denominator is well defined. It is useful for helping the learner see which areas they have and have not encountered in Revision.

Reviewed is not an achievement score. A learner must not be penalised, blocked or treated as behind merely because some Learn material remains unreviewed when stronger evidence already shows that they know and can apply the underlying material.

### Exam Readiness

`Exam Readiness` (shown as **Exam readiness**) is the primary learner-facing demonstrated-performance signal answering:

**Based on the available evidence, how ready does the learner currently appear to be to perform on this material under the relevant exam demands?**

Exam Readiness is driven by validated performance evidence from Practice and Exam Prep. Learn completion must not directly increase Exam Readiness merely because content was opened, read, watched or completed.

Evidence should be weighted according to what the activity can validly demonstrate. Retrieval and flashcards may provide strong recall evidence; quizzes and topic tests may provide broader understanding evidence; exam-style questions, mark-scheme-aligned responses, timed work, full papers and Exam Simulator evidence provide increasingly direct evidence of exam performance.

A practice format may contribute evidence only for the knowledge and skills it can validly test. Strong flashcard performance must not be treated as proof that the learner can execute extended evaluation, complex calculation, practical or other skills that flashcards cannot validly assess.

### Evidence confidence

The learner's Exam Readiness judgement and Revision's confidence in that judgement are separate concepts.

A learner may appear strong on the evidence seen so far while Revision still has limited confidence because the evidence is narrow, old, inconsistent or does not cover enough of the relevant curriculum/assessment demand. The product should explain this distinction in plain English rather than expose an unexplained pseudo-precise confidence percentage.

## 1. No guaranteed grades

Revision must never guarantee or imply a guaranteed examination outcome.

It must not say or imply statements such as:

- "You will get an A";
- "You are guaranteed a grade 7";
- "Use Revision and you will improve by two grades"; or
- any equivalent claim that presents an uncertain future exam result as certain.

Revision may help students improve preparation and may estimate likely outcomes where the evidence is sufficiently strong, but it must preserve the distinction between support, evidence and certainty.

## 2. Estimated grades are permitted when evidence supports them

Revision may provide an estimated grade or grade range where there is sufficient relevant evidence.

Such estimates should rely more heavily on strong evidence such as:

- exam-style question performance;
- timed assessment;
- full-paper performance;
- Exam Simulator evidence;
- repeated performance across relevant topics; and
- the breadth and consistency of the evidence available.

An estimated grade must be clearly labelled as an estimate. It must not be presented as an official school predicted grade, a guaranteed result or a formal exam-board judgement.

Where confidence is limited, Revision should say so and explain what additional evidence would improve the estimate.

## 3. "On track" must always be anchored

"On track" must never appear as an unexplained universal status.

Revision may describe a student as on track only where there is an explicit reference point, such as:

- progress against an agreed revision plan;
- specification coverage required before an exam;
- progress relative to the known exam date and time remaining;
- progress towards a clearly defined target; or
- another deliberately defined and understandable benchmark.

The student should always be able to understand **on track for what**.

For example, Revision may say that a student is currently on pace to address remaining weak areas before an exam based on the exam date and revision plan. That is different from saying the student is generically "on track" without context.

## 4. Coverage and Reviewed are not understanding

Opening, viewing or completing learning material may contribute to a Reviewed/coverage judgement, but it must not by itself justify saying that a topic is understood, mastered or exam ready.

Understanding should be supported by evidence from the student's answers and learning performance, such as retrieval, quizzes, tests, exam questions or other validated assessment interactions.

Revision must preserve the distinction between:

- **Reviewed / coverage** — the student has meaningfully encountered or revised an area;
- **understanding/mastery** — evidence suggests the student can recall, explain or use that knowledge; and
- **exam readiness** — evidence suggests the student can apply the knowledge effectively under exam-style conditions.

These signals may legitimately diverge. A learner may have reviewed little Revision content but show strong readiness through valid assessment evidence, or may have reviewed all available content while still demonstrating weak performance.

## 5. Mastery requires meaningful evidence

Strong labels such as "mastered" should require meaningful assessment evidence rather than one successful interaction.

Where practical, mastery should be supported by repeated or corroborating evidence over time.

A single successful quiz may increase confidence in the student's understanding, but it should not automatically establish durable mastery.

The exact thresholds and weighting are an evidence and implementation question and must be validated rather than invented solely for UI convenience.

## 6. Progress indicators may move down

Revision must be allowed to revise earlier judgements when new evidence justifies doing so.

If later evidence suggests that previous confidence was too high, understanding has weakened or exam readiness is lower than previously believed, the relevant indicator may decrease.

This should be explained constructively rather than presented as punishment or as the student "losing" earned progress.

The explanation should focus on what new evidence changed the picture and what the student can do next.

Reviewed history should remain a truthful record of meaningful content encounter and should not be reduced merely because performance later weakens.

## 7. Important claims must be explained in plain English

Whenever Revision presents a material judgement such as:

- weak area;
- strong area;
- mastered;
- on track;
- exam ready;
- estimated grade or grade range;
- readiness increase or decrease; or
- a meaningful change in priority,

the student should be able to understand in simple, plain English:

1. what the judgement means;
2. what actions or evidence contributed to it;
3. why it changed, where relevant;
4. how confident Revision is, where material; and
5. what the student should do next.

The system should prefer explanations such as "Your readiness increased because your last three topic tests were strong and you improved on your latest timed paper" over unexplained scores, percentages or status changes.

## 8. Evidence strength should match claim strength

Stronger claims require stronger evidence.

Revision should use weaker language where the evidence is early, narrow or inconsistent, and stronger language only when the evidence becomes sufficiently broad and reliable.

Passive signals such as time spent, pages opened or videos watched may provide context or Reviewed state but should not carry the same evidential weight as demonstrated answers and exam performance.

The learner should not be required to complete every available Practice format. Alternative validated formats may contribute evidence to the same underlying curriculum nodes. However, a format cannot provide evidence for skills it does not validly assess.

## 9. Starting-check evidence is directional, not progress

When Revision has little or no Student-specific evidence for a newly added course, a short starting check may be used to improve the first recommendation.

Starting-check observations are a deliberately weak **directional evidence** class. They must retain explicit provenance and must not become indistinguishable from ordinary scored Practice evidence merely because the underlying question format is the same.

Starting-check evidence may:

- identify a sampled topic worth investigating first;
- influence the immediate first recommendation; and
- support cautious explanatory language that Revision is still learning about the Student.

Starting-check evidence must **not by itself**:

- mark a topic reviewed or covered;
- establish understanding, proficiency or mastery;
- create or increase a readiness score;
- count toward the minimum evidence threshold for readiness;
- create an estimated grade or on-track claim; or
- permanently label a Student strong or weak.

One correct sampled answer proves only that the Student answered that sampled item correctly. One incorrect answer is a provisional reason to investigate, not proof of a broad weakness.

Later normal Learn, Practice and exam evidence may confirm, weaken or overturn the initial signal and should dominate later judgements according to the normal evidence-quality and recency rules.

Automated assurance must prove that starting-check evidence is excluded from ordinary Reviewed, mastery and readiness calculations.

## 10. Exam readiness requires exam-relevant evidence

Exam readiness is not the same as understanding a subject.

A student may understand a topic but still need practice applying knowledge under exam constraints.

Exam-readiness claims should therefore increasingly depend on evidence such as:

- exam-style questions;
- mark-scheme-aligned performance;
- timed tasks;
- full papers; and
- Exam Simulator performance.

Practice evidence such as flashcards, retrieval, quizzes, calculations and topic tests may contribute where it validly demonstrates relevant knowledge or skills, but it must not be weighted as though it were identical to authentic exam-performance evidence.

As the exam approaches, exam-relevant evidence should become more important in readiness judgements than passive coverage or low-pressure learning activity.

## 11. No completion tax

Revision must not create an artificial completion requirement that forces a learner through content or activity formats solely to improve a progress indicator.

Where stronger existing evidence already demonstrates the intended knowledge or skill, Revision should be able to recommend that the learner spend their limited time elsewhere. Unreviewed Learn content may remain visibly unreviewed without reducing an otherwise well-supported readiness judgement.

Similarly, strong Learn completion must not compensate for weak Practice or Exam Prep performance.

## 12. Forecasts are guidance, not destiny

Any forecast of future performance must remain revisable as new evidence appears.

Revision should avoid language that makes an estimated grade, readiness level or on-track judgement feel fixed or inevitable.

Forecasts should support action by helping the student understand what is currently working, what still needs attention and how future evidence may change the picture.

## Decision test

Before presenting a progress or outcome claim, Revision should be able to answer:

1. What exactly are we claiming?
2. What evidence supports it?
3. Is the evidence strong enough for the strength of language being used?
4. Is the reference point clear?
5. Can the student understand in plain English why the judgement exists or changed?
6. Does it avoid treating Reviewed/activity completion as achievement?
7. Does the claim avoid implying certainty about an uncertain future exam result?
8. Does it provide a useful next action?

## Documentation impact

This v0.3 clarification establishes Reviewed as a secondary content-exposure signal and Exam Readiness as the primary demonstrated-performance signal. Product-system, learner-navigation and Content Factory authorities must remain aligned with these semantics. Historical progress evidence must not be rewritten.

## Documentation impact (Learner v2.1)

Version 0.4 records the Founder decisions of 1 October 2026: the three measures, the five status labels and their colours, Just started versus Not started, readiness with no predicted grade for the learner app launch, the examiner checklist rules and release gate, and the unscored Quick check. "Reviewed" is renamed Topics covered for learners; Low / Medium / Good and "Building" are retired from learner-facing copy. The engine mapping to the five labels was confirmed by the Founder on 1 October 2026. `Course Overview Progress Signals.md`, `Learn MVP Experience.md`, `Course Learning Blueprint.md` and `Returning Student Home Experience.md` carry pointers to this change.


## Proposed FI-007 restricted learner-test evidence exception (25 November 2026)

Not active until specific governed merge and scoped FI-007 Ready. Founder correction recorded in #706 comment 7169656725; scope and exclusions in `10-product-governance/Assisted Exam Answer Marking.md`. For authorised private testing only, accepted, source-aligned but not yet examiner-calibrated written marks may be consumed by the normal Progress evidence engine so the complete learner journey is testable. Preserve distinct versioned pilot provenance, distinguish independent and assisted attempts, cap confidence attributable to pilot evidence, and do not claim an official grade, calibrated accuracy or atom-level mastery from an essay total. Allow affected pilot records to be excluded/superseded and recompute normal projections without losing existing genuine learner history. Exact weighting, independence checks and rollback must be proved before scoped Ready/release. Public calibrated use remains subject to the existing human benchmark and validated-evidence requirements.

### Proposed FI-007 engineering-only stage clarification — 30 November 2026

Subject to explicit Founder approval and governed merge of the specific amendment in `10-product-governance/Assisted Exam Answer Marking.md`, followed by separate scoped human engineering Ready: integration and weighting/recomputation tests may be built with isolated synthetic identities only, without real learner-data activation. Actual evidence controls, weighting, independent assessment and full recomputation proof remain mandatory before the separate private learner activation decision. No live projections may consume unapproved pilot results; no general relaxation of evidence or privacy authority.
