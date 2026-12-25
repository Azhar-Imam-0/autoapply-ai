# AutoApply AI

A job discovery and application workspace for performance marketing, growth, paid media, e-commerce and adjacent roles.

## Current implementation status
- Next.js App Router dashboard deployed to Vercel.
- Supabase Google OAuth / email authentication connected.
- Candidate profile editor and private PDF resume upload are available.
- Saved roles and a user-controlled application status tracker are available.
- Job ingestion runs through a JWT-protected Supabase Edge Function.
- 32 source records are configured: 30 enabled and 2 disabled pending ATS endpoint validation. Configured does not mean every source has passed a successful live ingestion test.
- Job records are deduplicated by original listing URL. Posting dates are kept separate from discovery timestamps; Greenhouse posting-date enrichment uses the official `first_published` field when available.
- India eligibility is conservative: international remote roles are shown as eligible only when the listing explicitly supports India/global applicants. Unverified roles are separated from verified roles.

## Product rules
- Sort verified job posting dates newest first; keep undated/unverified dates separate.
- Prioritize roles posted in the last 24 hours when a verified original posting timestamp exists.
- Include roles with genuine partial overlap; do not invent a relevance score.
- India roles: remote, hybrid and on-site.
- International roles: remote only, and only when the employer explicitly accepts applicants based in India.
- Never invent candidate facts or answers.
- Do not submit legal attestations or work-authorization declarations without confirmed facts and authorization.
- Respect site terms, rate limits, authentication, CAPTCHAs and anti-bot controls.

## Current limitations
- The source registry is still below the planned 100-source target and new sources require live validation.
- PDF files are stored privately; automatic resume text extraction is not yet implemented.
- AI-generated application answers with evidence traceability are not yet implemented inside the app.
- Applications are tracked as drafts/statuses; the app does not automatically submit applications.
- The ingestion function requires a signed-in user session when manually invoked from the dashboard.

## Stack
Next.js App Router, TypeScript, Supabase Postgres, Supabase Auth, private Supabase Storage and Vercel.

## Local setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
5. Run `npm run dev`.

Use the project's publishable key in the browser. Never expose a Supabase secret/service-role key in client code or a `NEXT_PUBLIC_` variable.

## Database
The initial schema, private resume storage and authenticated RLS policies are maintained under `supabase/migrations/`. Source registry and ingestion run metadata are maintained in the connected Supabase project; keep any future schema changes in versioned migrations.

## Security
RLS is enabled on user-owned tables. Resume files are stored in a private bucket with user-folder policies. Keep candidate documents private and use authenticated access only. Never automate CAPTCHA bypasses, credentials, or legal attestations.

See [docs/ROADMAP.md](docs/ROADMAP.md) for remaining work.


## Hindi lesson audio (Sarvam Shreya)
- The RBI learning centre uses Sarvam Bulbul v4 Flash with the Hindi conversational Shreya persona for generated lesson audio.
- Set `SARVAM_API_KEY` as a server-only Vercel environment variable to enable audio generation. Never expose it with a `NEXT_PUBLIC_` prefix.
- Audio is generated only when the user presses **Generate / Play Shreya**. It is not generated automatically.
- Current published pay-as-you-go rate is ₹2 per 1,000 characters, excluding GST. Sarvam currently grants ₹100 in signup credits to verified users; requests stop when credits are exhausted unless the account is topped up.
- Lesson transcripts are split into separate MP3 parts at the API character limit; the app provides playback and per-part downloads. Generated audio is kept in page memory and is not persisted to the database or storage.
