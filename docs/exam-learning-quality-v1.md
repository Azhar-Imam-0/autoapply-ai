# Exam Learning Quality System — v1

## Goal
Build a source-grounded, exam-specific learning system for RBI Grade B, SEBI Grade A and NABARD Grade A. Never turn an RSS headline into a full lesson without syllabus relevance, context, source verification and assessment.

## Exam-specific pattern snapshots (checked 27 December 2026)
- RBI Grade B 2026: Phase I is objective (GA, English, Quant and Reasoning; 200 marks / 120 minutes). Phase II includes ESI, English writing skills, and General Finance & Management. ESI and Finance & Management each combine objective and typed descriptive components. The official RBI notification and information handout remain controlling.
- SEBI Grade A 2026: the official advance intimation dated 23 December 2026 confirms the streams but explicitly says the detailed advertisement is due on 29 January 2027. The exact 2026 marks, timings and syllabus are therefore not yet confirmed. The UI labels the 2025 detailed pattern only as a previous-cycle reference.
- NABARD Grade A 2026-27: the detailed advertisement (Advertisement No. 06/Grade A/2026-27) is available. For RDBS/Rajbhasha, Phase I has 200 questions / 200 marks / 120 minutes, with qualifying aptitude and merit sections (GA, ESI and ARD). Generalist mains has descriptive English and ESI/ARD objective plus descriptive components. Phase III includes a mandatory 90-minute psychometric test and a 50-mark interview for RDBS/Rajbhasha. The 2026-27 notice lists Phase I on 1 February 2027 and Mains on 14 March 2027 (subject to change). Specialist streams require separate syllabus mapping; the notice says their illustrative syllabus will be uploaded separately.

## Question style taxonomy
Canonical question_style codes: single_correct, multiple_statement, assertion_reason, match_following, chronology, incorrect_pair, application_caselet, data_interpretation, numerical, descriptive_short, descriptive_long, essay, precis, comprehension.
Do not force every style into every exam paper. The paper/phase and official handout determine which styles are applicable. Store provenance separately:
- official_verbatim: reproduced from an official paper/handout with a traceable reference and permitted use.
- memory_based: reconstructed from candidate recall; show provider, exam cycle/shift if known, and an explicit disclaimer.
- original_practice: newly authored practice question; never label it PYQ.
- coaching_adapted: adapted from secondary material; cite the provider and independently verify the concept.

## Lesson structure
1. Concept from zero: define every technical term.
2. Background: why the concept/institution/policy exists.
3. Mechanism: how it works, with a simple real-life example.
4. Current update: exact date, authority, what changed, who is affected, effective date and what did not change.
5. Exam connection: map to exact exam, phase, paper, syllabus topic and likely cognitive skill.
6. Worked example: calculations or scenario where relevant.
7. Question checkpoint: questions immediately after the relevant information, not only at the end.
8. Revision: concise recall sheet and misconceptions.
9. Descriptive practice: only for papers that prescribe descriptive writing.

Each objective question must include options, one defensible key (unless explicitly multi-select), detailed reasoning, why distractors are wrong, difficulty, exam mapping, style, provenance and source. For statement questions, explain every statement separately. For numerical questions, show formula, substitutions, units and calculation. For caselets/data questions, retain the source passage/table needed to answer.

## Source hierarchy and rules
1. Official recruitment notification, syllabus, information handout and official previous-year paper.
2. Official regulator/ministry/department publications and primary data.
3. Official multilateral institution reports (IMF, World Bank, FAO, UN etc.).
4. Verified exam papers and candidate-recalled question compilations, clearly labelled.
5. Reputed coaching providers (EduTap, ixamBee, Oliveboard, Adda247, Testbook and specialist NABARD providers) as secondary teaching/practice references only.
Coaching content must never override an official notification or primary source. Never present a memory-based reconstruction as an official verbatim PYQ. Store source URL, publisher, publication date, retrieval/verification date, authority tier and relevant excerpt/claim. Prefer two independent sources for contentious or changing claims, with the official source as final authority.

## Current-affairs relevance gate
Classify each feed item before creating a lesson:
- high: new regulation/circular, monetary or fiscal policy, major scheme, important report/data release, major institutional decision, significant financial-market or rural/agriculture development.
- medium: useful institutional development or sector update with a clear syllabus link.
- low: routine individual case/order, administrative appeal, routine tender, event announcement or item without a meaningful syllabus connection.
- exclude: duplicate, non-substantive, unverifiable, promotional or unrelated item.
Low/exclude items must not create full lessons or long audio. An individual RTI appeal that merely interprets the RTI Act is not a new KYC/securities rule. Do not infer a policy change from an adjudicatory title.

## Audio quality
Audio script must be a separately authored spoken lesson, not a copy of the headline or a generic boilerplate paragraph. Use Hindi/Hinglish narration with English technical terms. Estimate duration from actual script word count; never claim a 12-minute lesson for a short script. Include pause points and examples. Audio generation should be queued only after content passes quality checks.

## Publish gate
A lesson can be published only if: primary source URL is reachable and matches the described claim; date, institution, scope, operative status and figures are checked; syllabus mapping exists for at least one exam; concept/background/mechanism are substantive and non-duplicative; question checkpoints exist where objective testing applies; answer keys and explanations pass validation; audio duration matches script if audio is advertised; importance and relevance are assigned; reviewer/verification timestamp is recorded.
Otherwise keep it in review/draft. Never auto-publish unreviewed feed summaries.

## Data model implemented in v1
- exam_catalog: exam identities and current pattern reference year.
- exam_question_styles: canonical question taxonomy.
- exam_source_registry: official and secondary source registry with authority tier.
- exam_lesson_sections: ordered lesson blocks and question checkpoints.
- Additive exam mapping and provenance fields on existing lessons, questions and syllabus items.

## Syllabus coverage currently mapped
- RBI Grade B: 88 mapped syllabus entries across the existing foundation topics plus ESI and General Finance & Management additions.
- SEBI Grade A General stream: 32 mapped entries covering securities-market awareness plus Commerce/Accountancy, Management, Finance, Costing, Companies Act and Economics. The 2026 detailed syllabus remains pending.
- NABARD Grade A Generalist: 43 mapped entries across GA, ESI and ARD foundations, expanded for the 2026-27 cycle. Specialist disciplines are not yet complete.

## Implementation status and remaining work
- The exam-specific /exam-prep interface now reads the exam catalogue, syllabus, question-style taxonomy, lessons, sections and verified questions. It includes phase/paper and stream filters, exam-mapped current-affairs archive, a non-publishing review queue, syllabus search, section-level checkpoints, browser Hindi/Hinglish audio playback and descriptive answer drafting.
- Three source-checked foundation lessons have been seeded (RBI, SEBI and NABARD), with two original-practice questions each and ordered lesson sections. These are examples of the content standard, not a claim that the full course is complete.
- Unreviewed current-affairs briefs are archived from the published feed. The revised RSS pipeline classifies for syllabus relevance, excludes routine administrative/individual orders and stores new briefs as drafts requiring human verification; it no longer auto-publishes them.
- Legacy question rows are explicitly marked unverified until their provenance and answer keys are audited.
- Remaining work: finish the full official syllabus mapping (including all SEBI 2026 details after publication and NABARD specialist streams), build out chapter-by-chapter lessons and multi-style question banks, audit old questions, and add a human review workflow for current-affairs drafts. Coaching providers are secondary pedagogical references only; official notifications and primary publications override them.

## Exam-first application shell (December 2026)
- The root route now opens the exam-preparation centre.
- The previous complete job workspace is preserved at `/jobs`; the exam centre exposes one `Job information` link to that route.
- The active exam selector now contains NABARD Grade A, SEBI Grade A, RBI Grade A (General, CSG Cadre) and RBI Grade B.
- RBI Grade A is mapped against RBI's PY 2026 General CSG Cadre notification (Advt. RBISB/DA/03/2026-27). The official notice specifies the broad test areas; the expanded chapter-level list is labelled as a preparation navigation map, not an official verbatim chapter list.
- Every syllabus row has a topic-specific YouTube search link. Every displayed practice question has a question-specific video-explanation search link. These are targeted search-result links, not claims that a specific video has been editorially reviewed.
- RBI Grade A PY 2026 syllabus map is stored with six official broad areas plus 22 chapter-level navigation entries. Its CBT Paper I/Paper II timings and marks are shown from official Appendix II; group activities and interview are separately displayed.
- The job workspace is no longer part of the main navigation. It is accessible only through the single `Job information` entry in the exam-prep header.
