# AutoApply AI

A job discovery and application workspace for performance marketing, growth, paid media, e-commerce and adjacent roles.

## Current status
Initial scaffold and database design. Not yet connected to Supabase, deployed, or authorized to submit applications.

## Product rules
- Sort verified job posting dates newest first; keep undated/unverified dates separate.
- Include roles with genuine partial overlap; no strict relevance-score cutoff.
- India roles: remote, hybrid and on-site.
- International roles: remote only, and only when the employer explicitly accepts applicants based in India.
- Never invent candidate facts or answers.
- Do not submit legal attestations or work-authorization declarations without confirmed facts and authorization.
- Respect site terms, rate limits, authentication, CAPTCHAs and anti-bot controls.

## Stack
Next.js App Router, TypeScript, Supabase Postgres and private Storage (planned).

## Local setup
1. Install Node.js 20.9+.
2. Run npm install.
3. Copy .env.example to .env.local and add Supabase values.
4. Run npm run dev.

The dashboard runs with demo data when Supabase credentials are absent. SQL migration: supabase/migrations/0001_initial_schema.sql.

## Security
Never expose the Supabase service-role key in browser code. Enable Row Level Security and keep resumes in a private bucket.

## Roadmap
See docs/ROADMAP.md. Job eligibility and employer requirements must be verified against the original listing before an application is prepared or submitted.
