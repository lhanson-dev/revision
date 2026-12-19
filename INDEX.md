# Knowledge Index

Use this file to find the governing source before substantive work.

## Migration
- Existing-repository adoption instructions → `MIGRATING_EXISTING_PROJECT.md`
- Existing repository workflow → `80-company-workflows/Existing Repository Adoption Workflow.md`
- What knowledge exists today? → `90-governance-registers/Knowledge Estate Inventory.md`
- What happens to each legacy source? → `90-governance-registers/Authority Migration Register.md`
- What conflicts require Founder resolution? → `90-governance-registers/Authority Conflict Register.md`

## Technical foundation

- LF-05 39 original written-question **student-readable distinct dropdown labels** (metadata-only migration, tested titles, unchanged question IDs/fingerprints and saved answers) → `docs/technical/LF-05 Full-bank Written Practice Implementation.md`, `supabase/migrations/20261125220000_improve_lf05_question_selector_titles.sql`.


- LF-05 PR #854 33-original **source-rights and exact-review disposition ledger** (15 Business + 18 Psychology additional held; final 39 target, remaining rights/method gates) → `audits/2026-11-25-lf05-33-rights-and-review-release-ledger.md`; guarded *review-only* promotion candidate → `docs/technical/release-candidates/lf05-33-promotion-review-only.sql.txt`.
- LF-05 25 November clean Marshbrook blind MINOR review upload, source adjudication and unresolved independent-session provenance; 33 held, 6 live, same PR #854 → `audits/2026-11-25-lf05-clean-marshbrook-review-adjudication.md` and `audits/lf05-fresh-chat-review/2026-11-25-clean-marshbrook-user-submitted-review.md`.


- LF-05 25 November **13/13 updated-guide reviewer PASS claims, 21 unchanged guide PASS and 32 unchanged blind PASS verified per exact SQL row**; strict clean-context one-question Marshbrook blind recheck still required due previous-hint contamination; real local 39-question signed-in A4 and corrected pgTAP in PR #854, no release → `audits/2026-11-25-lf05-final-delta-review-adjudication.md`, `audits/lf05-fresh-chat-review/2026-11-25-clean-marshbrook-blind.md`, `docs/technical/LF-05 Full-bank Written Practice Implementation.md`.

- LF-05 **proposed fresh ChatGPT conversation A3 without API billing** (11 sealed 3-item blind/guide batches in draft PR #854, required provenance and read-only evidence check, no reduction of independent QA or publication gate) → `80-company-workflows/Content Accuracy Assurance Gate.md`, `docs/technical/LF-05 Fresh Chat Independent Review Route.md`; separate governance PR pending approval.

- LF-05 proposed 25 November independent 33-item A3 reviewer HTTP 429 diagnostics, bounded retry and correct AQA section guardrails (unchanged 33 held) → `docs/technical/LF-05 PR854 Independent A3 Reviewer.md`; separate governed infrastructure PR requiring approval.

- Course Practice two-choice layout (scored questions versus original, self-review extended writing; optional warm-ups and compact REV; PR #857 draft) → `docs/technical/Practice Two-Choice Layout.md`.

- LF-05 21 November follow-up to merged reviewer PR #858: second exact-head original 33 A3 run #44904071213 accepted three Psychology blind+guided items, then failed on invalid response shape; 30 lacked accepted new reviews, 33 HELD; proposed fail-closed diagnostic and bounded retry infrastructure → `docs/technical/LF-05 PR854 Independent A3 Reviewer.md`.\n- LF-05 reviewer source and paper-format correction merged PR #858 (first 25/33 partial review remains historical, not item acceptance) → `docs/technical/LF-05 PR854 Independent A3 Reviewer.md`.
- PR #854 proposed independent blind+guide original 33-item source reviewer infrastructure → `docs/technical/LF-05 PR854 Independent A3 Reviewer.md`; no educational A3 verdict yet, #698/#706.

- LF-05 25 November **complete fresh-chat Stage 2** (33 guided verdicts: 21 PASS/11 MINOR/1 MATERIAL; all 12 targeted corrections committed but still HELD pending exact-guide delta recheck; original Stage 1 32 PASS/1 MINOR, no blocked question); source-per-row verified 21 unchanged guides/32 unchanged blind questions → `audits/2026-11-25-lf05-stage2-fresh-chat-guided-adjudication.md`, `audits/lf05-fresh-chat-review/README.md`, `docs/technical/LF-05 Full-bank Written Practice Implementation.md`; #854 DRAFT, no release.

- LF-05 **25 November user-supplied blind fresh-chat review of all 33 held original questions** (32 PASS, 1 MINOR Marshbrook, 0 material; guidance UNREVIEWED; context/rights pending) → `audits/lf05-fresh-chat-review/2026-11-25-user-submitted-blind-review.md`, `audits/lf05-fresh-chat-review/2026-11-25-stage1-blind-structured.json`, and `docs/technical/LF-05 Full-bank Written Practice Implementation.md`; draft PR #854, all 33 HELD.

- LF-05 25 November **33 held originals now split into 11 exact-source three-item blind and guided packets** for independent new ChatGPT chat review without API billing; no educational approval, 6/39 published → `audits/lf05-fresh-chat-review/README.md`, `audits/lf05-fresh-chat-review/receipt.template.json`; proposed governed review-method PR #862.

- LF-05 25 November **second** independent A3 on corrected exact head was **30/33 partial HOLD** (provider HTTP 429; 4 unique disputed material identities); verified primary PDFs show §4.2.3.1 scientific processes and §3.6.2 HR performance, with question/packet corrections pending fresh A3 → `audits/2026-11-25-lf05-all33-a3-adjudication.md`, `docs/technical/LF-05 Full-bank Written Practice Implementation.md`.
- LF-05 25 November complete independent original 33-question A3 run (3 guided MATERIALs), actual source adjudication, corrected held guides and exact re-review obligation → `audits/2026-11-25-lf05-all33-a3-adjudication.md`, `docs/technical/LF-05 Full-bank Written Practice Implementation.md`; PR #854 HELD pending new A3/A4 and Founder-approved publication.
- LF-05 exact-source independent review inputs for **all 33 still-held original written items**, split into question-only blind packet and later guided challenge packet (not A3 verdicts or publication) → `audits/2026-11-17-lf05-33-blind-question-review-packet.md`, `audits/2026-11-17-lf05-33-guided-review-packet.md`, and `audits/2026-11-17-lf05-complete-39-candidate-disposition.md`; #698/#706, draft PR #854.
- LF-05 full-bank signed-in Psychology Paper 3 option relevance: validated Plan `revision_assessments.scope.topicIds` for all 27 AQA 7182 combinations and browser-changed selections; source-first material A3 recheck → `src/app/psychology-paper3-option-scope.ts`, `src/app/Lf05WrittenPracticePanel.tsx`, `tests/e2e/lf05-psychology-paper3-saved-options-a4.spec.ts`, `docs/technical/LF-05 Full-bank Written Practice Implementation.md`, `audits/2026-11-17-lf05-complete-39-candidate-disposition.md`; draft PR #854, no production change. 

- LF-05 full **39 authored question identities staged** only in stacked draft candidate branch (six live, six PR #853 held, further 27 held; source/held inventory **not yet learner publication**) → `audits/2026-11-17-lf05-complete-39-candidate-disposition.md`, `docs/technical/LF-05 Full-bank Written Practice Implementation.md`, `supabase/migrations/20261117222000_stage_lf05_remaining_27_review_candidates.sql`; #698/#706. 
- LF-05 next-six Psychology-priority original writing candidates (three Psychology compulsory, three Business; **held**, revised guides awaiting fresh independent A3/A4 and governed release) → `audits/2026-11-17-lf05-next-six-source-staging.md`, `docs/technical/LF-05 Full-bank Written Practice Implementation.md`, and `supabase/migrations/20261117212000_stage_lf05_next_six_review_candidates.sql`; #698/#706.

- LF-05 proposed standard signed-in writing access (Founder 16 November correction; removal of per-account gate without weakening RLS, guide-after-submit, or 14-day expiry) → `10-product-governance/Course Learning Blueprint.md`, `50-engineering-standards/Release & Deployment Standard.md`, `docs/technical/LF-05 Full-bank Written Practice Implementation.md` and new `supabase/migrations/20261116220000_lf05_uniform_authenticated_access.sql`; tracked in #706; PR #852 merged and deployed 17 November 2026. 
- LF-02 completed mock retakes and saved evidence safety → `docs/technical/LF-02 Completed Mock Retakes.md`
- LF-03 AQA Psychology Social Influence scored MCQ correction, versioned learner evidence and exact legacy checkpoint compatibility → `docs/technical/LF-03 Social Influence MCQ Validity.md`
- LF-03 targeted published AQA Psychology/Business MCQ quality source audit and bounded exception queue → `audits/2026-11-02-lf03-mcq-bank-source-audit.md`
- LF-03 #787 AQA Psychology Relationships four source-grounded context-specific V2 MCQs, original-score exclusion and exact prior checkpoint recovery (source-blob independent A3 pass, release and learner acceptance pending) → `docs/technical/LF-03 Relationships V2 MCQ Source and Evidence Correction.md`
- LF-03 #787 AQA Psychology Forensic Psychology four original, scenario-based V2 MCQ candidates; original scores and exact saved-session compatibility preserved (**original-source independent AI A3 pass; not yet released or learner accepted**) → `docs/technical/LF-03 Forensic Psychology V2 MCQ Source and Evidence Correction.md`
- LF-03 #787 all-six-published-pack Business/Psychology MCQ identity and conservative per-item disposition gate (source risk signals, not educational pass) → `docs/technical/LF-03 Actual Published MCQ Inventory and Disposition.md`
- LF-03 #787 Memory four-item option-set defect, source-aligned versioned V2 MCQs and historical evidence preservation → `docs/technical/LF-03 Memory MCQ Application Correction.md`
- Issue #698 / LF-03 Psychology Cognition and Development: four original source-targeted V2 decisions replacing repeated definition checks, exact historical checkpoint recovery and original-source independent A3 pass; production and learner acceptance pending → `docs/technical/Issue 698 Psychology Cognition and Development V2 MCQ Correction.md`
- LF-03 #787 Attachment two-item V2 scenario correction, old-session and scored-history preservation (draft educational HOLD) → `docs/technical/LF-03 Attachment MCQ Validity Correction.md`
- LF-03 #787 Issues and Debates two V2 scenario MCQ candidates, old six-item session and historic evidence preservation (educational A3 HOLD) → `docs/technical/LF-03 Psychology Issues and Debates V2 MCQ Correction.md`
- Consolidated private learner acceptance matrix (2 November 2026, release-bound synthetic/production/hosted/direct observations, #665/#703/#765) → `audits/2026-11-02-private-learner-acceptance-matrix.md`
- LF-04 Psychology authored question stimulus across untimed, timed and self-marking Exam Prep views (candidate; real learner acceptance open) → `docs/technical/LF-04 Psychology Question Stimulus Visibility.md`
- LF-05 first six **exact-version A3 PASS/PASS originals** (five Business, one Psychology; deployed 16 November 2026 under #851; #852 standard signed-in access deployed 17 November 2026) → `audits/2026-11-15-lf05-first-six-source-verified-staging.md` and `docs/technical/LF-05 Full-bank Written Practice Implementation.md`; #698/#706.
- LF-05 full-bank written Practice / Exam Prep (**expanded human Ready approved in #706; engineering In Progress, implementation draft PR #850, A4/child activation outstanding**) → `10-product-governance/backlog/LF-05 Mark-Value Written Practice Readiness Analysis.md`; #698/#706
- LF-05 proposed **full Business and Psychology original written-practice delivery** (39 authored drafts: 22 no-material A3, 17 material HOLD; full specification/variants beyond 39 still unresolved). Requested 15 November 2026; replaces four-only *delivery endpoint* after separate Founder-approved normative merge and expanded Ready → `10-product-governance/Course Learning Blueprint.md` and `10-product-governance/backlog/LF-05 Mark-Value Written Practice Readiness Analysis.md`; #698/#706.
- LF-05 first four restricted-family original training candidates (three exact-version A3 question/guide PASS/PASS; one Memory PASS/MINOR on earlier bytes; Memory edits require delta independent review; A4/Ready/activation outstanding) → `audits/2026-11-14-lf05-first-four-restricted-pilot-item-evidence.md`; governed staged product authority candidate in `10-product-governance/Course Learning Blueprint.md`; #698/#706.
- LF-05 original 37 written question-guide pairs plus two separately authored Psychology contextual variants: proposed trusted-main, Founder-triggered, batch blind A3 assurance runner (research only; no AI A3 pass, not LF-05 Ready and no site publication) → `docs/technical/LF-05 First Family Written A3 Reviewer.md`; #698/#706 and draft PR #834
- LF-05 first actual all39 independent A3 run 14 November: 13/11/15 blind pass/minor/material; 0/2/37 guided; **overall HOLD**, shared original authored grids omitted from guided reviewer input. Dated evidence, NOT approval or live content → `audits/2026-11-14-lf05-all39-initial-A3-hold-and-packet-triage.md`; #698/#706 and draft PR #834.
- LF-05 4 November source-first 2027 extended-writing topic/candidate and actual published written-item inventory (dated evidence, **not** tariff/education sign-off) → `audits/2026-11-04-lf05-written-assessment-demand-baseline.md`; #698/#706
- LF-05 #698/#706 original *research-only* exam-format candidate question bank and individual indicative guides (17 Psychology 16-mark-style topic families; Business 10 × 16 + 10 × 25; **independent A2/A3/A4 and 2027 tariff verification HOLD**, no learner publication); exact-current seven-item learner usability packet separates first-attempt prompts, post-attempt guidance and no-personal-data feedback (**not** a mark scheme or educational pass) → `research/lf05-extended-response/README.md`, `research/lf05-extended-response/psychology-7182-2027-17-topic-original-16-mark-candidates.md`, `research/lf05-extended-response/business-7132-2027-10-area-original-16-and-25-mark-candidates.md`, `research/lf05-extended-response/learner-review/`
- LF-05 #698/#706 Psychology Memory + Issues/Debates two original 16-mark-style question response-calibration fixtures (six **unmarked drafts**, A2/A3/A4 and 2027 tariff HOLD; not live) → `research/lf05-extended-response/psychology-memory-issues-16-mark-independent-review-fixture.md`
- LF-04 Business Practice case relevance: topic-scoped existing case selection (released PR #781; original learner acceptance and syllabus adequacy still open) → `docs/technical/LF-04 Business Practice Case Relevance.md`
- LF-04 #810 proposed trusted independent Psychology original case A3 reviewer (separate infrastructure approval, not an educational pass) → `docs/technical/LF-04 PR810 Psychology Case Independent A3 Review.md`
- LF-04 Psychology Practice: proposed topic-relevant unscored cases for five published topics, source/learner acceptance still open → `docs/technical/LF-04 Psychology Practice Case Warmups.md`
- LF-06 Psychology mental-health definitions atomic flashcards (released PR #796; real learner and full educational assurance open) → `docs/technical/LF-06 Psychology Atomic Flashcards.md`
- Engineering baseline → `50-engineering-standards/Engineering Standards.md`
- Architecture rules → `50-engineering-standards/Architecture Principles.md`
- Testing/assurance → `50-engineering-standards/Testing & Assurance Standard.md`
- Security → `50-engineering-standards/Security Standard.md`
- Release/deployment → `50-engineering-standards/Release & Deployment Standard.md`
- Prototype / Staging / Production path-to-live topology → `docs/technical/Path to Live Environments.md`
- Production backend readiness gate → `docs/technical/Production Backend Readiness Gate.md`
- Founder approval pre-merge status gate → `docs/technical/Founder Approval Gate.md`
- Operations/health → `50-engineering-standards/Observability & Operations Standard.md`
- Founder assurance implementation → `docs/technical/Founder Assurance Implementation.md`
- Risk-based assurance-plan implementation → `docs/technical/Risk-Based Assurance Plan Implementation.md`
- Approved architecture target → `docs/technical/Target System Architecture.md`
- Learner Courses / course-membership implementation → `docs/technical/Learner Courses Implementation.md`
- Course Overview activity tiles and duplicate Ask REV removal, visual-only approval → `docs/technical/Course Overview Exploration Visual Refresh.md`; `audits/2026-11-01-pr754-course-overview-visual-approval.md`
- Issue #760 compact editorial Course Overview redesign, Founder-approved scope and guarded visual assurance → `docs/technical/Course Overview Compact Editorial Tiles.md`; `audits/2026-11-01-pr762-compact-course-overview-visual-approval.md`
- Student first-use onboarding / GJ-01 implementation → `docs/technical/Student First-Use Onboarding Implementation.md`
- LF-01 short-desktop exam-date calendar viewport correction (draft, not yet accepted) → `docs/technical/LF-01 Exam Date Calendar Viewport Correction.md`
- PR #623 Home visual approval / baseline provenance (not merge authority) → `audits/2026-10-13-home-622-visual-approval.md`
- PR #637 FI-001 Home Practice-question visual approval (four baselines only; not merge authority) → `audits/2026-10-18-fi001-home-practice-visual-approval.md`
- PR #655 R2 Learn desktop light/dark visual approval (two baselines only; not merge authority) → `audits/2026-10-21-pr655-learn-visual-approval.md`
- PR #655 Practice phone light visual approval (one baseline only; not merge authority) → `audits/2026-10-21-pr655-practice-phone-light-visual-approval.md`
- Issue #622 Home refinement review evidence (not authority) → `audits/2026-10-13-home-refinement-622.md`
- Returning Student Home / direct useful-activity implementation → `docs/technical/Returning Student Home Implementation.md`
- Interface system / reusable learner UI primitives / migration sequence → `docs/technical/Interface System Implementation.md`
- Learner design-system Phase C implementation reconciliation / KEEP-FIX-REMOVE plan → `docs/technical/Learner Design System Implementation Reconciliation.md`
- Learner design consistency Issue #616 corrective inventory and acceptance limits (13 October 2026; evidence, not authority) → `audits/2026-10-13-learner-design-consistency-616.md`
- Interface-system enterprise consistency / token-component-asset operating rules → `docs/technical/Interface System Operating Standard.md`
- Reusable interface component/icon/asset registry and contributor usage → `docs/technical/Interface System Component Registry.md`
- Interactive component quality / button sizing, states and page-level implementation → `docs/technical/Interactive Component Quality Implementation.md`
- Protected interactive design-reference canvas / component-gap visibility / Phase D reconciliation target → `docs/technical/Design Lab Implementation.md`
- Learn/Practice focused-work Interface System migration → `docs/technical/Interface System B4 Learn and Practice Migration.md`
- Exam Prep / Exam Simulator Interface System migration → `docs/technical/Interface System B5 Exam Prep and Exam Experience Migration.md`
- Admin / operations Interface System migration → `docs/technical/Interface System B6 Admin Migration.md`
- Pre-B7 light/dark compatibility integrity hardening → `docs/technical/Interface Theme Integrity Pre-B7.md`
- B7 learner-shell recurring icon ownership consolidation → `docs/technical/Interface System B7 Shell Icon Consolidation.md`
- B7 shared overlay/focus ownership consolidation → `docs/technical/Interface System B7 Overlay Focus Consolidation.md`
- B7 canonical identity and recurring glyph ownership consolidation → `docs/technical/Interface System B7 Identity and Glyph Consolidation.md`
- B7 final compatibility retirement / visual acceptance gate → `docs/technical/Interface System B7 Final Acceptance.md`
- Release-lineage recovery checkpoints / current recovery invariant → `docs/technical/Release Lineage Recovery Checkpoint.md`
- Fifth governed release-lineage recovery after the 2026-10-05 GitHub Actions incident → `decisions/ADR-0030-fifth-release-lineage-recovery-after-github-actions-incident.md`
- Subscription billing target / Stripe provider boundary / webhook-reconciliation model → `docs/technical/Subscription Billing Architecture.md`
- Issue #698 Business §3.7.2 six distinct financial-ratio methods and 12 original independently entered final-number candidates (educational A2/A3 HOLD; WS5 learner evidence pending) → `docs/technical/Issue 698 Business 3.7.2 Financial Ratio Practice.md`
- Issue #698 Business Paper 1 essay choice and paper-time guidance correction, with remaining review limits → `docs/technical/Issue 698 Business Paper Choice and Pacing Guidance.md`
- Practice typed final-number one-mark assessment scope and legacy method-mark integrity fix → `docs/technical/Practice Typed Calculation Mark Integrity.md`
- Issue #698 Business break-even/network diagram method, published unscored construction drills and assurance limits → `docs/technical/Issue 698 Business Graph and Network Construction Practice.md`
- Issue #698 Psychology 7182 original critical-value table lookup and self-marked scatter construction correction, scoped AI A2/A3 pass for original head; latest integration and live acceptance outstanding → `docs/technical/Issue 698 Psychology Critical Value Table and Scatter Practice.md`
- Issue #698 dated PR #759 independent A2/A3 review of original 5 learner activities (historical exact head; subsequent heads require revalidation) → `audits/2026-11-01-pr759-original-a3-review.md`
- Issue #698 PR #759 restricted trusted independent Psychology critical-table and scatter A2/A3 reviewer (not installed until separate merge) → `docs/technical/Issue 698 Psychology PR759 Trusted A3 Review.md`
- Issue #698 PR #746 gated fresh independent Psychology A3 original-assessment reviewer on approved main (proposed trusted automation; not itself educational sign-off) → `docs/technical/Issue 698 Psychology PR746 Trusted Independent A3 Review.md`
- Issue #698 Psychology 7182 original independently scored sign-test S calculation pair, source mapping and limited evidence → `docs/technical/Issue 698 Psychology Sign Test Scored Practice.md`
- Issue #698 exact AQA Psychology A-level §7.2 mathematical annex 32-capability provisional source-to-live supply check (NOT educational adequacy) → `docs/technical/Issue 698 Psychology A Level Mathematical Annex Source Capability Review.md`
- Issue #698 trusted fresh independent Psychology PR #768 A2 teaching reviewer (workflow requires separate Founder-approved merge before use) → `docs/technical/Issue 698 Psychology PR768 Trusted A2 Review.md`
- Issue #698 dated first Psychology Social Influence PR #768 independent A2 **fail/hold** (five material findings, one minor; original exact-head receipt preserved) → `audits/2026-11-01-psychology-pr768-first-a2-hold.md`
- Issue #698 AQA Psychology 7182 §4.1.1 Social Influence four source bullets → 21 provisional named demand checks, four original A2 Learn corrections and explicit independent-review HOLD → `docs/technical/Issue 698 Psychology Social Influence A2 Teaching Correction.md`
- Issue #698 restricted independent original Psychology Social Influence Practice A3 reviewer for PR #773 (trusted-main-only, separate Founder approval and exact-head trigger) → `docs/technical/Issue 698 Psychology PR773 Trusted A3 Review.md`
- Issue #698 Psychology Social Influence application/evaluation Practice: 8 original source-targeted scored scenario decisions and 4 unscored written drills (candidate A3 HOLD) → `docs/technical/Issue 698 Psychology Social Influence Applied and Evaluation Practice.md`
- LF-03 PR #779 trusted blinded A3 review trigger, exact-head read-only provider isolation and $0.50 cap → `docs/technical/LF-03 PR779 Fresh A3 Reviewer.md`
- LF-03 #787 Memory PR #788 trusted two-context A3 workflow, exact-head immutable Memory content and separate Founder approval → `docs/technical/LF-03 Memory Fresh Independent A3 Reviewer.md`
- LF-03 #787 Attachment PR #794 trusted blind-key and separate-feedback A3 reviewer (draft) → `docs/technical/LF-03 PR794 Attachment Independent A3 Reviewer.md`
- LF-03 #787 Issues and Debates PR #803 independent blind-key and separate-feedback A3 reviewer (separate infrastructure approval) → `docs/technical/LF-03 PR803 Issues and Debates Independent A3 Reviewer.md`
- Issue #698 / #787 PR #825 Cognition and Development four-item trusted source-limited blind-key and separate-feedback A3 reviewer; proposed infrastructure only, not an educational approval → `docs/technical/Issue 698 PR825 Cognition Independent A3 Reviewer.md`
- LF-03 #787 PR #840 original Forensic Psychology four-item trusted, exact-head blind-key and separate-feedback A3 reviewer (**proposed infrastructure, not independently run**) → `docs/technical/LF-03 PR840 Forensic Independent A3 Reviewer.md`
- LF-03 #787 Relationships PR #816 four-context trusted exact-head independent A3 reviewer (proposed infrastructure, separate approval required) → `docs/technical/LF-03 PR816 Relationships Independent A3 Reviewer.md`
- Issue #698 exact PDF Psychology 7182 §4, 117 source content-bullet checkpoints → 118 existing Learn prototype pages across 17 topics (structural presence only, not educational adequacy) → `docs/technical/Issue 698 Psychology Section 4 Source Bullet to Learn Crosswalk.md`
- Issue #698 Psychology 7182 v1.4 source-first 17-topic section structure and 17 bounded inferential-testing skill candidates (not whole-course completeness or adequacy) → `docs/technical/Issue 698 Psychology Source First Scope and Inferential Review.md`
- Issue #698 current **published** AQA Business/Psychology per-requirement supply crosswalk, exact tagged question IDs, truthful unverified source/PDF and educational-status boundaries → `docs/technical/Issue 698 Real Published Course Requirement Evidence Crosswalk.md`
- Issue #698 PR #836 trusted original Business §3.7.2 ratio A2/A3 reviewer extension (separate infrastructure approval and exact-head CI before use; 12 calculations not written AO3/AO4) → `docs/technical/Issue 698 Business PR836 Financial Ratio Independent A2A3 Reviewer.md`
- Issue #698 approved-main/owner-guarded exact-head independent Business A2/A3 reviewer for Marketing #777/#784 and Operations #805/#820; proposed CRLF owner-comment compatibility fix (historical invocation FAIL, education still HOLD) → `docs/technical/Issue 698 Business PR777 PR784 Independent A2A3 Review.md`
- Issue #698 Business §§3.3.1–3.3.2 market growth, size, share and sales-growth source-to-learner review and final-answer corrections → `docs/technical/Issue 698 Business Marketing Measures Practical Assurance.md`
- Issue #698 AQA Business §3.3.2 distinct firm sales-growth source mapping, two scored numerical cases and bounded exact-skill Plan recheck candidate → `docs/technical/Issue 698 Business Marketing Measures Practical Assurance.md` (follow-up section); `audits/2026-10-31-business-sales-growth-source-to-learner-addendum.json`
- Issue #698 Business §3.5.2 reuse of original budget/cash-flow construction, six typed finance results and evidence limits → `docs/technical/Issue 698 Business Budget and Cash Flow Practice.md`
- Issue #698 existing Business Practice DataDrills grouped to their actual topic while retaining untagged legacy courses → `docs/technical/Issue 698 Business Topic-Scoped Data Drills.md`
- Issue #698 AQA Business 7132 interpretation-only elasticity demand, published Learn correction and safe unshipped Practice alignment → `docs/technical/Issue 698 Business Elasticity Exam Alignment.md`
- Issue #698 independent AQA Business §3.1.1 source-to-Learn review, profit importance and typed calculations (16 scoped obligations, not whole-course completion) → `docs/technical/Issue 698 Business 3.1.1 Profit Assurance.md`
- Issue #698 Business §3.1.2 source-first ownership, shareholder value and share-price teaching correction with scoped 19-obligation evidence → `docs/technical/Issue 698 Business 3.1.2 Share Value Assurance.md`
- Issue #698 Business §3.1.3 original single-target external-environment cost/demand Practice, bounded seven-factor source audit and honest learner evidence limits → `docs/technical/Issue 698 Business 3.1.3 External Environment Practice.md`
- Issue #698 Business §3.2.2 decision-tree expected value/net gain typed scored Practice, 16-atom scoped audit and honest assessment boundaries → `docs/technical/Issue 698 Business 3.2.2 Decision Tree Numerical Assurance.md`
- Issue #698 Business §3.4.2 four source-named operational measures: original method teaching and eight distinct one-mark final-result candidates (scoped AI A2/A3 PASS; full-course, release and production acceptance HOLD) → `docs/technical/Issue 698 Business 3.4.2 Operational Measures Scored Practice.md`
- Issue #698 Business §§3.4.3–3.4.5 source-to-live 30-check candidate crosswalk and original §3.4.5 plotted inventory Learn plus bounded single-number Practice (bounded A2/A3 PASS on reviewed head; final integration, live student acceptance and full-course assurance still open) → `docs/technical/Issue 698 Business Operations 343-345 Source-to-Live.md`
- Issue #698 Business §3.3.3 exact-PDF market-positioning map construction teaching, original paper self-check, removal of incorrect gross-profit targeting instruction and 11-row bounded source-to-learner evidence → `docs/technical/Issue 698 Business 3.3.3 Positioning Map Construction.md`; `audits/2026-11-02-business-333-positioning-map-source-to-learner.json`
- Issue #698 Business §3.3.4 Boston Matrix and seven-P source-grounded Learn / unscored Marketing Practice, 21 provisional capability-level evidence rows and assurance limits → `docs/technical/Issue 698 Business 3.3.4 Boston and Seven Ps.md`; `audits/2026-11-02-business-334-marketing-mix-source-to-learner.json`
- Issue #698 AQA Business official v2.0 source-first full 42-section baseline, 194 checking prompts, quantitative annex and assessment boundaries (NOT a whole-course atomic adequacy pass) → `docs/technical/Issue 698 AQA Business Source First Section Baseline.md`
- Issue #698 canonical **provisional** AQA Business source-to-learner assurance register: 42 source sections, historic candidate identities preserved, three newly separated §3.7.1 competence checks, exact published Learn/Practice/Exam candidates and explicit unverified education/learner-acceptance state → `scripts/assurance/data/aqa-business-7132-canonical-learner-assurance.json`; `docs/technical/Issue 698 AQA Business Canonical Atomic Learner Assurance Register.md`
- Issue #698 first six Business §§3.1.1–3.2.3 source-derived atomic review and actual three-paper Learn/Practice candidate crosswalk (80 provisional atoms, NOT whole-course sufficiency) → `docs/technical/Issue 698 Business 3.1-3.2 Source to Published Candidate Review.md`
- Issue #698 AQA Business §§3.3–3.10, 36-section Marketing-to-Strategy candidate audit (421 provisional skill checks, not verified complete atom denominator or adequacy pass) → `docs/technical/Issue 698 Business 3.3-3.6 Source Capability Review.md`
- Content Factory target architecture → `docs/technical/Content Factory Architecture.md`
- Executable site-ingestion contract for generated Learn/Practice/Exam Prep (real AQA course proof and new-course binding requirements) → `docs/technical/Content Factory Site Content Ingestion.md`
- Content Factory repeatability 22 October scenario baseline (dated audit; not new production authority) → `audits/2026-10-22-content-production-repeatability-baseline.md`
- Content Factory qualification-shape provider-free proof protocol (non-publishing research) → `research/content-production-repeatability/QUALIFICATION-SHAPE-PROOF.md`
- Content Factory qualification-projection structural checker (internal candidate, not release gate) → `docs/technical/Content Factory Qualification Projection Preflight.md`
- Content Factory Stage 4 independent Foundation/Exam Truth to candidate learner-pack projection, verified ID crosswalk and provider-free HOLD tests (pre-publication only) → `docs/technical/Content Factory Independent Foundation Learner Projection.md`
- Content Factory Stage 5 Edexcel 9BS0 official-facts section-level intake, candidate Business node opportunities, source-rights HOLD and non-publishing tests → `docs/technical/Content Factory Stage 5 Edexcel 9BS0 Intake.md`
- Stage 5 Edexcel 9BS0 original unscored ten-mark response discrimination trial and reviewer-only export (not independent approval) → `research/content-production-repeatability/edexcel-9bs0-market-assessment-remediation-review.md`
- Stage 5 Edexcel 9BS0 Market 18 missing demand/PED/YED skill original teaching and Practice research + arithmetic preflight (no learner publication) → `research/content-production-repeatability/edexcel-9bs0-market-demand-elasticity-review.md`
- **Current** Stage 5 Edexcel 9BS0 Market external subject/assessment review input and empty decision-return template (supersedes historical reviewer handoff; no expert approval) → `research/content-production-repeatability/edexcel-9bs0-market-current-independent-review-instructions.md`
- Second-board Business and GCSE science qualification-shape trial (research, not publication authority) → `research/content-production-repeatability/BOARD-SHAPE-TRIAL-2026-10-22.md`
- Content Factory whole-paper mock production implementation / AQA 7132 Mock Profile and provider-free validation → `docs/technical/Content Factory Mock Exam Production.md`
- Content Factory reusable Subject Knowledge Foundation / Business controlled trial → `docs/technical/Content Factory Subject Foundation Trial.md`
- Content Factory foundation-gated staged implementation target → `docs/technical/Content Factory Foundation-Gated Implementation Plan.md`
- Content Factory AI-assured Foundation lifecycle / pre-production asset and release gate → `docs/technical/Content Factory AI-Assured Foundation Gate.md`
- Content Factory Foundation-native internal Learn/Practice production, assurance and retained live proofs → `docs/technical/Content Factory Foundation-Native Internal Learning Assets.md`
- Content Factory Foundation-native atomic Course Truth learning obligations / exact Learn-Practice evidence placement → `docs/technical/Content Factory Foundation-Native Atomic Learning Obligations.md`
- Content Factory Foundation pre-calibration Paper 2 / Paper 3 assembly guard → `docs/technical/Content Factory Foundation Pre-Calibration Assembly Guard.md`
- Content Factory v2 automated course-build implementation plan → `docs/technical/Content Factory v2 Implementation Plan.md`
- Content Factory v2 live external provider/source pilot implementation → `docs/technical/Content Factory v2 Live Adapter Pilot.md`
- Content Factory reliability qualification harness / paid-pilot pause → `docs/technical/Content Factory Reliability Qualification Harness.md`
- Content Factory provider-contract hardening / Pilot #7 reliability correction → `docs/technical/Content Factory Provider Contract Hardening.md`
- Content Factory durable resume / checkpoint reuse / cumulative course spend → `docs/technical/Content Factory Durable Resume and Spend.md`
- Content Factory Pilot #9 learning / teaching-point / final Coverage Map remediation → `docs/technical/Content Factory Pilot 9 Learning and Coverage Remediation.md`
- Content Factory Pilot #9 structured assessment / command-mark / coverage / MCQ remediation → `docs/technical/Content Factory Pilot 9 Assessment Integrity Remediation.md`
- Content Factory Pilot #10 deterministic coverage-evidence locator remediation → `docs/technical/Content Factory Pilot 10 Coverage Evidence Locator Remediation.md`
- Content Factory Pilot #11 assessment command/demand provider-contract remediation → `docs/technical/Content Factory Pilot 11 Assessment Command Contract Remediation.md`
- Content Factory Pilot #12 shared response-demand command-contract remediation → `docs/technical/Content Factory Pilot 12 Response Demand Contract Remediation.md`
- Content Factory Pilot #13 deterministic Marking Pack AO-total remediation → `docs/technical/Content Factory Pilot 13 Marking Pack AO Total Remediation.md`
- Content Factory Pilot #14 targeted assessment contract repair → `docs/technical/Content Factory Pilot 14 Targeted Assessment Contract Repair.md`
- Content Operations Admin implementation → `docs/technical/Content Operations Admin Implementation.md`
- Authentication implementation → `docs/technical/Authentication Implementation.md`
- Approved stack → `docs/technical/Technology Stack.md`
- Refactor sequence → `docs/technical/Technical Refactor Plan.md`
- Technical decision history → `decisions/ADR-0001-frontend-stack.md` through `decisions/ADR-0030-fifth-release-lineage-recovery-after-github-actions-incident.md`

- Proposed intelligent exam-backwards programme target (not current implementation) → `docs/technical/Intelligent Exam-Backwards Planner Target Architecture.md`
- Programme-first FI-001 implementation/value gap audit (dated evidence) → `audits/2026-10-15-fi-001-vision-governance-implementation-gap.md`
- New FI-001 programme-first Definition of Ready (Founder-approved Ready 15 October; draft PR #637 In Progress, not Live) → `10-product-governance/backlog/FI-001 Intelligent Programme Reset Readiness Analysis.md`
- Student-value acceptance oracle (13 scenarios, not verified production passes) → `10-product-governance/backlog/FI-001 Programme Value Scenarios.md`
- FI-001 exact-head prioritisation and omissions educational review queue (internal deterministic evidence; educational HOLD) → `audits/2026-10-18-fi001-priority-opportunity-review.md`
- FI-001 Business 7132 original assessment A3/A4 review queue (mechanical checks only; independent human review HOLD) → `audits/2026-10-19-fi001-business-exam-assurance-queue.md`
- FI-001 Product Owner thirteen-scenario educational acceptance checkpoint (dated HOLD; no human validation) → `audits/2026-10-20-fi001-product-owner-educational-acceptance.md`
- FI-001 Business 7132 44-item, Psychology scope and written marking expert review handoff (not signed off) → `audits/2026-10-20-fi001-business-7132-educational-review-handoff.md`
- FI-001 supervised real-student comprehension study protocol (observation not yet performed) → `audits/2026-10-20-fi001-student-comprehension-study-protocol.md`
- Proposed architecture decision (not yet accepted/implemented) → `decisions/ADR-0032-proposed-single-exam-backwards-programme.md`

- Recovery R2 focused learning evidence and activity integrity (candidate technical implementation) → `docs/technical/Recovery R2 Activity Integrity Implementation.md`
- Recovery R2 remaining session work, first bounded exam submission retry fix and durable Practice/exam follow-ups → `docs/technical/Recovery R2 Remaining Session Implementation.md`
- Recovery R2 durable Practice question-session candidate, versioned owner-only checkpoints and fail-closed release dependency → `docs/technical/Recovery R2 Durable Practice Checkpoints.md`
- REC-10 approved exam recovery behaviour and bounded exam-answer retention → `10-product-governance/Exam Session Recovery.md`; candidate implementation and assurance → `docs/technical/Recovery R2 Durable Exam Attempts.md`
- REC-10 privacy/data-rights release review (staged product triage, pilot conditions, external public sign-off) → `docs/technical/REC-10 Privacy and Data Rights Release Review.md`
- Development merge vs private family testing vs public go-to-market stages → `50-engineering-standards/Release & Deployment Standard.md`
- REC-10 narrow family-test preflight and accountable child-data decision → `docs/technical/REC-10 Family Test Preflight.md`
- Public go-to-market legal, privacy, safety, content, accessibility, security and commercial review log (Issue #663; `PUBLIC-PRIV-01` etc.) → `90-governance-registers/Public Learner Launch Gate Register.md`
- Current product recovery control programme (Phase 1 approved PR #653; implementation corrections tracked separately) → `docs/technical/Revision Product Recovery Control Plan.md`
- 21 October recovery approved-main source audit, technical risks and open-PR coordination inventory (dated evidence) → `audits/2026-10-21-revision-recovery-phase1-baseline.md`

## Company and product
- Founder doctrine / founding beliefs → `00-company-foundation/Founder Doctrine.md`
- Mission, vision and purpose → `00-company-foundation/Mission Vision and Purpose.md`
- Product strategic thesis / Personalised Revision Intelligence / bootstrap allocation and sequencing → `00-company-foundation/Product Strategy.md`
- Strategic positioning → `00-company-foundation/Strategic Positioning.md`
- Target audience and personas → `10-product-governance/Target Audience and Personas.md`
- Student problem definition → `10-product-governance/Student Problem Definition.md`
- Product promise → `10-product-governance/Product Promise.md`
- Product principles → `10-product-governance/Product Principles.md`
- Product system model / structured learner intelligence / Weakness Repair / adaptive recall foundations → `10-product-governance/Product System Model.md`
- Course learning design / learning-node classification / Learn-Practice-Exam Prep treatment selection → `10-product-governance/Course Learning Blueprint.md`
- Issue #727 Home/Course Overview unfinished-work continuation and section-spotlight Definition-of-Ready analysis → `10-product-governance/backlog/Unfinished Work Continuation Visibility Readiness Analysis.md`
- Issue #727 Home/Course Overview saved-work projection, recovery navigation and assurance → `docs/technical/Issue 727 Unfinished Work Visibility Implementation.md`
- Issue #736 Practice topic chooser saved-work visibility and source-backed resume status consistency → `docs/technical/Issue 736 Practice Saved Topic Visibility.md`
- PR #728 Course Overview desktop light/dark visual-only Founder approval, candidate screenshot digests and release boundaries → `audits/2026-10-30-pr728-course-overview-visual-approval.md`
- Adaptive revision planner / Plan / REV planning behaviour → `10-product-governance/Adaptive Revision Planning.md`
- Returning Student Home hierarchy / REV recommendation / today's plan / exams / global Progress / courses and activity orientation → `10-product-governance/Returning Student Home Experience.md`
- Scope and capability taxonomy → `10-product-governance/Scope and Capability Taxonomy.md`
- Subscription tiers / entitlement policy / purchaser-payer-supporter roles / FI-002 MVP boundary → `10-product-governance/Subscription Plans and Entitlements.md`
- Pre-commercial learner plan state / default-Free / manual test assignment / temporary all-access rule → `10-product-governance/Pre-Commercial Subscription Foundation.md`
- Assisted exam-answer marking / FI-007 MVP, learner experience and marking allowance rules → `10-product-governance/Assisted Exam Answer Marking.md`
- FI-007 proposed private-test full learner loop and bounded synthetic Business model comparison (Analyse; human calibration deferred; no live marker) → `research/fi007-marking/README.md`; #706 / #860.
- FI-007 initial protected server-side written marking implementation (**synthetic Engineering Ready Founder-approved; In Progress, no live marker**) → `docs/technical/FI-007 Protected Written Marking Implementation.md`; #706.
- FI-007 successful single-answer receipt, proposed synthetic-only engineering Ready/activation split and holistic evidence weighting candidate → `research/fi007-marking/2026-11-30-engineering-integration-candidate.md`; governing proposed amendment in `10-product-governance/Assisted Exam Answer Marking.md`; #706.
- FI-007 39-item published written bank automatic-marking gap inventory (25 November, not a numerical calibration or content review) → `research/fi007-marking/2026-11-25-live-bank-marking-inventory.json`.
- Core user journeys → `10-product-governance/Core User Journeys.md`
- Student lifecycle journey screen-purpose / acceptance contracts (PR #590; effective only after Founder-approved merge) → `10-product-governance/Student Lifecycle Journey Contracts.md`
- WP2 Student lifecycle experience / code-vs-contract / targeted assurance audit (12 October 2026; point-in-time evidence, not authority) → `audits/2026-10-12-student-lifecycle-experience-and-assurance-wp2.md`
- Authentication experience → `10-product-governance/Authentication Experience.md`
- Information architecture / primary learner navigation → `10-product-governance/Information Architecture.md`
- Global learner navigation / persistent Ask REV behaviour → `10-product-governance/Global Learner Navigation.md`
- Learner visual/layout/canvas authority / shared learner design foundations → `20-brand-and-experience/Learner Design System.md`
- Shared course content vs paper/component placement → `10-product-governance/Course Content and Assessment Component Placement.md`
- Candidate product features / prioritisation backlog → `10-product-governance/backlog/Product Feature Backlog.md` (non-authoritative until promoted)
- Issue #698 Business source-mapped published independent second scored questions for market share, capacity, payables and critical path (candidate; independent educational review pending) → `docs/technical/Issue 698 Business Published Independent Recheck Supply.md`
- Issue #703 PR #843 bounded Psychology sign-test statistic S trusted independent A2 educational reviewer (reviewer infrastructure ONLY, no content approval or student change) → `docs/technical/Issue 703 Psychology Sign Test Independent A2 Reviewer.md`
- Issue #703 course-local and global Progress share the same FI-001 scheduled next action, with exact Home Start and remaining learner acceptance limits → `docs/technical/Issue 703 Course Progress Shared FI001 Action.md`
- Issue #703 global Progress FI-001 scheduled next-action reconciliation (candidate; course-local Progress and authenticated acceptance remain open) → `docs/technical/Issue 703 Global Progress FI001 Next Action.md`
- Issue #703 Business authenticated actual Plan independent expected-value calculation retest candidate and evidence readback (CI and complete loop remain open) → `docs/technical/Issue 703 Business Authenticated Independent Recheck Acceptance.md`
- Issue #703 Business 7132 real isolated authenticated two-skill Marketing evidence readback and returning Plan/Progress first acceptance slice (full learner loop remains open) → `docs/technical/Issue 703 Business Authenticated Skill Evidence Acceptance.md`
- Issue #703 Psychology Paper 3 signed-in option selection, changed exam/availability and FI-001 Plan scope regression (QA candidate, not hosted learner acceptance) → `docs/technical/Issue 703 Psychology Paper 3 Auth Scope and Replanning Acceptance.md`
- Issue #703 Business browser-entered wrong Practice calculation → different independent Plan reassessment acceptance (authenticated browser acceptance; final main integration CI pending) → `docs/technical/Issue 703 Business Browser Practice to Independent Plan Recheck Acceptance.md`
- Issue #703 Home/Ask REV exact assessed-skill identity matching Plan's existing FI-001 recommendation, plus Progress remaining mismatch → `docs/technical/Issue 703 Home REV Exact Skill Focus Continuity.md`
- Issue #703 FI-001 Plan two-skill named evidence focus and independent expected-value/net-gain Browser/Auth checks (candidate, not full loop) → `docs/technical/Issue 703 Distinct Business Skill Focus in Plan.md`
- Issue #703 bounded incorrect Practice objective feedback → exact published Learn repair handoff, honest single-target session skill tiles and real Auth E2E candidate (not merged/live; broader acceptance open) → `docs/technical/Issue 703 Exact Practice Feedback Repair and Session Evidence.md`
- Issue #703 browser-completed Business targeted Learn page review after real wrong Practice result and before independent Plan recheck (candidate; CI pending) → `docs/technical/Issue 703 Browser-Completed Learn Review After Wrong Business Practice.md`
- Issue #704 / #705 bounded per-spec-item evidence: live MCQ and calculation mappings; B2b candidate exact-item calculation repair/recheck integration → `docs/technical/Issue 704 Skill-Level Assessment Evidence Implementation.md`
- FI-001 Gate B bounded assessed-skill/repair/recheck/whole-exam feasibility proposed Definition of Ready (Founder Ready approved 29 October 2026; no runtime implementation yet) → `10-product-governance/backlog/FI-001 Gate B Evidence-Led Learner Loop Readiness Analysis.md`; P0 acceptance #694 and #703
- FI-001 R2 full-exam programme Definition-of-Ready analysis (Founder-approved Ready following PR #628; implementation In Progress, not full R2 Live) → `10-product-governance/backlog/FI-001 Evidence-led Planner R2 Readiness Analysis.md` (readiness evidence and decision history, not normative product authority; see `Adaptive Revision Planning.md`)
- FI-023 Home v3 Definition-of-Ready and implementation boundaries → `10-product-governance/backlog/FI-023 Returning Student Home v3 Analysis.md` (readiness evidence; not normative Home authority)
- Personalised Revision Intelligence strategy-to-feature mapping / strategic execution spine → `10-product-governance/backlog/Personalised Revision Intelligence Strategy Mapping.md` (non-authoritative lifecycle mapping)
- Product backlog folder rules / strategic-anchor requirement → `10-product-governance/backlog/README.md`
- Other Founder/strategy authority → `00-company-foundation/`
- Product behaviour/scope/audience/journeys → `10-product-governance/`

## Brand and experience
- Emotional experience principles → `20-brand-and-experience/Emotional Experience Principles.md`
- Learner language → `20-brand-and-experience/Tone of Voice Framework.md`
- **Canonical learner visual + interaction design authority** → `20-brand-and-experience/Learner Design System.md`
- Learner UX/explanation principles → `20-brand-and-experience/Product UX Principles.md`
- Company-wide identity + wider cross-channel brand expression (learner-specific overlap delegated to Learner Design System) → `20-brand-and-experience/Visual Brand System.md`
- Button/action sizing, hierarchy, feedback states and action language → `20-brand-and-experience/Interactive Component Quality Standard.md`
- REV-led decision surfaces / supportive study-companion behaviour / proactive guidance + Ask REV interaction pattern → `20-brand-and-experience/REV Guidance and Conversation Pattern.md`
- Educational treatments for teaching content (Key Idea, Example, Worked Example, Diagram, Misconception, Quick check, Recap) → `20-brand-and-experience/Educational Treatment System.md`
- Subject accent colour mapping / usage / accessibility → `20-brand-and-experience/Subject Accent Colour System.md`
- Identity asset usage / wordmark clear space and minimum size / app icon and favicon framing → `20-brand-and-experience/Identity Asset Usage Rules.md`
- Learner design reconciliation decision history → `decisions/ADR-0031-reconcile-revision-design-system.md`
- Earlier learner redesign decision history (superseded for current design authority) → `docs/design/decisions/2026-10-01-learner-redesign-v2.md`
- Other brand/visual authority → `20-brand-and-experience/`

## Brand and marketing
- Core product messaging / no-shame positioning → `30-marketing-governance/Core Product Messaging.md`
- Marketing, website, content, SEO and channels → `30-marketing-governance/`

## Evidence, engineering and operations
- Evidence, trust and educational integrity → `40-evidence-and-trust/Evidence Trust and Educational Integrity.md`
- Educational content source licensing / AI-use / provenance → `40-evidence-and-trust/Educational Content Source Licensing and Provenance Standard.md`
- Privacy and student data principles → `40-evidence-and-trust/Privacy and Student Data Principles.md`
- Safeguarding standard → `40-evidence-and-trust/Safeguarding Standard.md`
- Claims and progress governance → `40-evidence-and-trust/Claims and Progress Governance.md`
- Other evidence, privacy and trust authority → `40-evidence-and-trust/`
- Engineering standards → `50-engineering-standards/`
- Subscription launch pricing / billing cadence / trial baseline / price presentation → `60-business-operations/Pricing and Billing Policy.md`
- AI/REV variable-cost envelopes / cost-weighted allowance principle / commercial AI cost guardrails → `60-business-operations/AI Cost and Allowance Policy.md`
- Content Factory bootstrap course-production cost / quality-first spend guardrails → `60-business-operations/Content Factory Bootstrap Cost Strategy.md`
- Product KPI and measurement framework → `60-business-operations/Product KPI Framework.md`
- Commercial, KPI and operations authority → `60-business-operations/`
- Current critical journey/control assurance coverage → `90-governance-registers/Assurance Coverage Register.md`
- Current known P0/P1/P2 defects and closure evidence → `90-governance-registers/Defect Register.md`

## AI and workflows
- AI rules and approval boundaries → `70-ai-operating-system/`
- Product feature definition, measurement and packaging → `80-company-workflows/Feature Definition and Measurement Workflow.md`
- Governed implementation / canonical runtime verification → `80-company-workflows/Governed Implementation Workflow.md`
- Journey-led experience review / screen-purpose contracts / short-PR programme → `80-company-workflows/Journey-Led Experience Review Workflow.md`
- New subject/paper content production and assurance → `80-company-workflows/Content Pack Production and Assurance Workflow.md`
- Content Factory governing process (fast path) / frozen ADR-0028 architecture / what blocks / two-round limit / failure handling → `80-company-workflows/Content Factory Fast-Path Process.md` (adopted by `decisions/ADR-0029-content-factory-fast-path-and-architecture-freeze.md`; takes precedence over earlier Content Factory standards on those points)
- Content Factory whole-paper mock production / Mock Profile, originality, whole-paper assurance and release boundary → `80-company-workflows/Content Factory Mock Exam Production.md`
- Source-first course prototype experimental exception / independent prototype operating boundary → `80-company-workflows/Source-First Course Prototype Experimental Exception.md`; prototype method/evidence → `research/source-first-course-prototype/`
- Content Factory run log (one line per fix or decision) → `content-factory/RUN_LOG.md`
- AQA 7132 named specification items / item-level coverage check and current gap report → `research/aqa-business-7132/2027/NAMED_ITEMS.json`, `scripts/assurance/check-aqa-business-7132-item-coverage.mjs`, `research/aqa-business-7132/2027/ITEM_COVERAGE_REPORT.json`
- AI session instructions for this repo (all tools) → `CLAUDE.md`, with `AGENTS.md` pointing to it for Codex and other agents
- Current Content Factory foundation/asset production sequencing → `80-company-workflows/Content Factory Foundation and Asset Production Model.md`
- Content Factory reusable Subject Knowledge Foundation / exact-course projection amendment → `80-company-workflows/Content Factory Subject Knowledge Foundation and Course Projection Amendment.md`
- Content Factory Course Learning Blueprint derivation / deterministic treatment planning → `80-company-workflows/Content Factory Course Learning Blueprint Amendment.md`
- Current Content Factory AI-assured Foundation sequencing amendment → `80-company-workflows/Content Factory AI-Assured Foundation Gate Amendment.md`
- Earlier Content Factory orchestration controls / legacy sequencing → `80-company-workflows/Content Factory Operating Model.md`
- Content Factory reliability qualification / legacy end-to-end proof controls → `80-company-workflows/Content Factory Reliability Qualification Standard.md`
- Content Factory v2 automated course build / legacy expert-review-ready sequencing → `80-company-workflows/Content Factory v2 Expert Review Ready Amendment.md`
- Minimal Content Operations Admin amendment → `80-company-workflows/Content Operations Admin v0.1 Amendment.md`
- Course vs assessment-component classification → `80-company-workflows/Course and Assessment Component Classification Check.md`
- Official awarding-body URL intake for new courses → `80-company-workflows/Awarding Body URL Content Intake Workflow.md`
- Learner-content factual / educational / assessment accuracy gate → `80-company-workflows/Content Accuracy Assurance Gate.md`
- New content source / specification coverage / v2 artifact template → `80-company-workflows/Content Pack Source and Coverage Template.md`
- Existing repository adoption → `80-company-workflows/Existing Repository Adoption Workflow.md`
- Other repeatable workflows → `80-company-workflows/`
- Registers/current governance state → `90-governance-registers/`

- Issue #705 source-first correction to AQA Business 7132 §3.2.2 independent reviewer scope (p14 risks/rewards/uncertainty/opportunity cost; historical FAIL/HOLD retained) → `docs/technical/Issue 705 AQA 322 Independent Reviewer Complete Source Scope.md`
- Issue #705 source-backed distinct Business expected-value and net-gain unscored guided method repairs (candidate; separate educational review/learner recheck required) → `docs/technical/Issue 705 Business Distinct Guided Method Repairs.md`
- Issue #705 PR #809 trusted independent A2/A3 educational review of Business expected-value and net-gain repairs (separate reviewer infrastructure, not an educational pass) → `docs/technical/Issue 705 PR809 Independent Guided Repair A2A3 Review.md`
- Bounded Issue #705 source-backed exact-skill repair and independent recheck candidate; safety and content supply limitations → `docs/technical/Issue 705 Source-Backed Skill Repair and Retest.md` (technical; not a normative status claim)

## Current implementation and history
- Current/target implementation documentation → `docs/technical/`
- Prototype / Staging / Production path-to-live target → `docs/technical/Path to Live Environments.md`
- Production backend readiness gate → `docs/technical/Production Backend Readiness Gate.md`
- Founder approval pre-merge status gate → `docs/technical/Founder Approval Gate.md`
- Founder assurance implementation → `docs/technical/Founder Assurance Implementation.md`
- Risk-based assurance-plan implementation → `docs/technical/Risk-Based Assurance Plan Implementation.md`
- Release-lineage recovery checkpoints → `docs/technical/Release Lineage Recovery Checkpoint.md`
- Learner Courses / course-membership implementation → `docs/technical/Learner Courses Implementation.md`
- Student first-use onboarding / GJ-01 implementation → `docs/technical/Student First-Use Onboarding Implementation.md`
- Returning Student Home implementation → `docs/technical/Returning Student Home Implementation.md`
- Wider REV Home / learner shell implementation → `docs/technical/REV Homepage Shell Implementation.md`
- REV Living E visual implementation → `docs/technical/REV Living E Implementation.md`
- Interface system implementation / UI primitive migration → `docs/technical/Interface System Implementation.md`
- Interface-system operating standard / enterprise consistency guardrails → `docs/technical/Interface System Operating Standard.md`
- Interface component registry / reusable components, icons and assets → `docs/technical/Interface System Component Registry.md`
- Interactive component quality implementation / cross-site button and specialist-control refinement → `docs/technical/Interactive Component Quality Implementation.md`
- Protected interactive Design Lab / current component canvas and implementation-gap visibility → `docs/technical/Design Lab Implementation.md`
- B4 Learn/Practice Interface System migration → `docs/technical/Interface System B4 Learn and Practice Migration.md`
- B5 Exam Prep / Exam Simulator Interface System migration → `docs/technical/Interface System B5 Exam Prep and Exam Experience Migration.md`
- B6 Admin / operations Interface System migration → `docs/technical/Interface System B6 Admin Migration.md`
- Pre-B7 interface theme integrity checkpoint → `docs/technical/Interface Theme Integrity Pre-B7.md`
- B7 learner-shell recurring icon ownership consolidation → `docs/technical/Interface System B7 Shell Icon Consolidation.md`
- B7 shared overlay/focus ownership consolidation → `docs/technical/Interface System B7 Overlay Focus Consolidation.md`
- B7 canonical identity and recurring glyph ownership consolidation → `docs/technical/Interface System B7 Identity and Glyph Consolidation.md`
- B7 final compatibility retirement / visual acceptance → `docs/technical/Interface System B7 Final Acceptance.md`
- Subscription billing target architecture → `docs/technical/Subscription Billing Architecture.md`
- Brand System production readiness / canonical asset package → `docs/technical/Brand System Production Readiness.md`
- Content Factory current staged target / migration plan → `docs/technical/Content Factory Foundation-Gated Implementation Plan.md`
- Content Factory reusable Subject Knowledge Foundation / Business controlled trial → `docs/technical/Content Factory Subject Foundation Trial.md`
- Content Factory AI-assured Foundation runtime / pre-production release boundary → `docs/technical/Content Factory AI-Assured Foundation Gate.md`
- Content Factory Foundation-native internal Learn/Practice production, assurance and retained live proofs → `docs/technical/Content Factory Foundation-Native Internal Learning Assets.md`
- Content Factory Foundation-native atomic Course Truth learning obligations / exact Learn-Practice evidence placement → `docs/technical/Content Factory Foundation-Native Atomic Learning Obligations.md`
- Content Factory Foundation pre-calibration Paper 2 / Paper 3 assembly guard → `docs/technical/Content Factory Foundation Pre-Calibration Assembly Guard.md`
- Content Factory architecture → `docs/technical/Content Factory Architecture.md`
- Content Factory v0.1 implementation → `docs/technical/Content Factory v0.1 Foundation Implementation.md`
- Content Factory v2 implementation plan → `docs/technical/Content Factory v2 Implementation Plan.md`
- Content Factory v2 live external provider/source pilot implementation → `docs/technical/Content Factory v2 Live Adapter Pilot.md`
- Content Factory reliability qualification harness / paid-pilot pause → `docs/technical/Content Factory Reliability Qualification Harness.md`
- Content Factory provider-contract hardening / Pilot #7 reliability correction → `docs/technical/Content Factory Provider Contract Hardening.md`
- Content Factory durable resume / checkpoint reuse / cumulative course spend → `docs/technical/Content Factory Durable Resume and Spend.md`
- Content Factory Pilot #9 learning / teaching-point / final Coverage Map remediation → `docs/technical/Content Factory Pilot 9 Learning and Coverage Remediation.md`
- Content Factory Pilot #9 structured assessment / command-mark / coverage / MCQ remediation → `docs/technical/Content Factory Pilot 9 Assessment Integrity Remediation.md`
- Content Factory Pilot #10 deterministic coverage-evidence locator remediation → `docs/technical/Content Factory Pilot 10 Coverage Evidence Locator Remediation.md`
- Content Factory Pilot #11 assessment command/demand provider-contract remediation → `docs/technical/Content Factory Pilot 11 Assessment Command Contract Remediation.md`
- Content Factory Pilot #12 shared response-demand command-contract remediation → `docs/technical/Content Factory Pilot 12 Response Demand Contract Remediation.md`
- Content Factory Pilot #13 deterministic Marking Pack AO-total remediation → `docs/technical/Content Factory Pilot 13 Marking Pack AO Total Remediation.md`
- Content Factory Pilot #14 targeted assessment contract repair → `docs/technical/Content Factory Pilot 14 Targeted Assessment Contract Repair.md`
- Content Operations Admin implementation → `docs/technical/Content Operations Admin Implementation.md`
- Authentication implementation → `docs/technical/Authentication Implementation.md`
- Material decision history → `decisions/`
- Course Learning Blueprint research/evidence and AQA Business 7132 reference application → `research/Course Learning Blueprint Evidence and AQA Business 7132 Reference - 2026-09-20.md`
- Teen audience UX research reference → `research/Teen Audience UX Research - 15 to 18 Year Olds.md`
- Other research/exploration → `research/`
- Point-in-time reviews → `audits/`
- Superseded material → `archive/`

## Migration note
The existing README/code remain important implementation evidence. The technical refactor is governed by the approved ADRs and standards rather than by copying current prototype structure forward.

- Issue #665 safe backend-ahead private admission preparation (dormant SQL hook, no live Auth activation) → `docs/technical/Private Admission Backend Preparation.md`
- Issue #665 ordinary non-pilot exam draft backend-ahead prerequisite and safe release sequencing → `docs/technical/Ordinary Learner Exam Backend Preparation.md`
- Issue #665 standard learner feature access and backend-ahead deployment/activation contract → `docs/technical/Learner Feature Access Implementation.md`; private admission and real-child-data preflight → `docs/technical/REC-10 Family Test Preflight.md`
- Private testing registration admission (shared-code, Supabase Before User Created hook and activation sequence) → `docs/technical/Authentication Implementation.md` and `docs/technical/REC-10 Family Test Preflight.md` (Issue #665)
- Private limited-family tester child-centred pre-use controller assessment and GO/NO-GO record (candidate; not legally approved) → `docs/technical/Private Family Test Pre-use Assessment.md`
- Issue #665 normal account registration without private test code (proposed superseding change, internet-accessible signup risk) → `10-product-governance/Authentication Experience.md`, `docs/technical/Authentication Implementation.md`, `90-governance-registers/Authority Conflict Register.md`
