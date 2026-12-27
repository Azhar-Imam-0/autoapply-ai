# Exam Learning Quality System — v1

## Goal
Build a source-grounded, exam-specific learning system for RBI Grade B, SEBI Grade A and NABARD Grade A. Never turn an RSS headline into a full lesson without syllabus relevance, context, source verification and assessment.

## Exam-specific pattern snapshots
- RBI Grade B 2026: Phase I objective; Phase II ESI and General Finance & Management each combine objective and typed descriptive sections; English is descriptive. Always re-check the live notification and information handout for the target cycle.
- SEBI Grade A: use the latest detailed notification as authority. The December 2026 advance intimation confirms the streams and two-paper phases but explicitly defers exact marks, timings and syllabus details to the detailed advertisement. Until that detailed 2026 advertisement is published, label the 2025 pattern as a reference, not as the 2026 confirmed pattern.
- NABARD Grade A 2025 is the latest detailed recruitment advertisement I verified directly on NABARD's official website in this research pass. Its RDBS prelims separates qualifying aptitude tests from merit tests in GA, ESI and ARD; Generalist mains includes descriptive English and ESI/ARD objective plus descriptive components. Do not label an unverified 2026 pattern as official until the detailed 2026 notification is found.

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

## Initial syllabus coverage seeded
- SEBI Grade A General stream: securities-market awareness plus Commerce/Accountancy, Management, Finance, Costing, Companies Act and Economics.
- NABARD Grade A Generalist: GA, ESI and ARD foundations.
- Existing RBI Grade B ESI and Finance & Management syllabus remains intact and is tagged to RBI Grade B.

## Current limitations / next implementation
The database schema and initial taxonomy are in place. The frontend still needs to consume exam_code, question_style and ordered lesson sections. The existing RSS refresh function still needs a controlled rewrite to classify before insertion and to keep unreviewed items out of the published feed. Existing legacy questions require a provenance audit before being displayed as PYQs. Full syllabus completion must be checked against each current detailed notification and stream.