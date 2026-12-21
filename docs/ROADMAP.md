# AutoApply AI Roadmap

## Completed
- [x] Initialize the Next.js + TypeScript dashboard and deploy to Vercel.
- [x] Connect Supabase Postgres, Auth and private Storage.
- [x] Add Google OAuth / email sign-in flow.
- [x] Add private PDF resume upload and candidate profile editor.
- [x] Add saved-job records and a user-controlled application tracker.
- [x] Add initial source adapters, URL deduplication and ingestion-run monitoring.
- [x] Add conservative India eligibility classification and verified posting-date handling.
- [x] Add responsive workspace styling and remove the external Google Fonts dependency.
- [x] Reduce dashboard data transfer by selecting only required job fields and limiting the initial job query.

## In progress
- [ ] Validate all enabled job sources through a fresh authenticated ingestion run.
- [ ] Expand from 32 configured source records (30 enabled, 2 disabled pending endpoint validation) toward 100 validated, permitted sources.
- [ ] Improve India-focused and India-eligible remote job coverage.
- [ ] Measure real-world desktop/mobile performance and tune database query latency based on observed timings.
- [ ] Add automated checks for source adapters, timestamp parsing, deduplication and India eligibility.
- [ ] Improve source health reporting, retries and stale-source handling.

## Not yet implemented
- [ ] Extract text from uploaded PDFs and let the user review/edit parsed candidate facts.
- [ ] Add job-to-profile matching with transparent evidence and no arbitrary hard cutoff.
- [ ] Add application answer drafting with traceable evidence from the user's profile/resume and job listing.
- [ ] Add confirmation reference/date capture for applications the user has submitted.
- [ ] Add safe, user-authorized browser-assisted form preparation. Never bypass CAPTCHA or submit legal attestations without explicit, verified user approval.
- [ ] Add end-to-end tests, error monitoring and backup/recovery checks.

## Product safeguards
- Only use public, permitted job feeds and official employer ATS endpoints.
- Never label a source as validated until a successful live run confirms it.
- Never treat a discovery timestamp or an update timestamp as the original posting date.
- International remote roles must explicitly allow India-based applicants before being classified as India-eligible.
- Never invent candidate facts, application answers, salaries, dates or employer requirements.
- Do not automatically submit applications, CAPTCHA responses, work-authorization declarations or other legal attestations.
