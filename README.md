# AutoApply AI

A job discovery and application workspace for performance marketing, growth, paid media, e-commerce and adjacent roles.

## Current status
- Next.js dashboard scaffold committed.
- Supabase project connected; database tables and private resume storage configured.
- Email magic-link sign-in UI is being added.
- Live job sourcing, profile/resume workflows and deployment are still in progress.

## Product rules
- Sort verified job posting dates newest first; keep undated/unverified dates separate.
- Include roles with genuine partial overlap; no strict relevance-score cutoff.
- India roles: remote, hybrid and on-site.
- International roles: remote only, and only when the employer explicitly accepts applicants based in India.
- Never invent candidate facts or answers.
- Do not submit legal attestations or work-authorization declarations without confirmed facts and authorization.
- Respect site terms, rate limits, authentication, CAPTCHAs and anti-bot controls.

## Stack
Next.js App Router, TypeScript, Supabase Postgres, Supabase Auth and private Storage.

## Local setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
5. Run `npm run dev`.

Use the project's publishable key in the browser. Never expose a Supabase secret/service-role key in client code or a `NEXT_PUBLIC_` variable.

## Database
Migrations:
- `supabase/migrations/0001_initial_schema.sql`
- `supabase/migrations/0002_private_resume_storage.sql`

## Security
RLS is enabled on user-owned tables. Resume files are stored in a private bucket with user-folder policies. Keep candidate documents private and use authenticated access only.

## Roadmap
See `docs/ROADMAP.md`. Job eligibility and employer requirements must be verified against the original listing before an application is prepared or submitted.
