-- Job source registry, ingestion audit trail and source freshness metadata.
-- Safe to run after the initial schema; existing rows and source records are preserved.

create table if not exists public.job_sources (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  ats_type text not null check (ats_type in (
    'greenhouse','lever','ashby','arbeitnow','remotive','remoteok',
    'jobicy','himalayas','weworkremotely','rippling'
  )),
  board_slug text not null,
  careers_url text not null,
  enabled boolean not null default true,
  last_checked_at timestamptz,
  last_success_at timestamptz,
  last_error text,
  jobs_found integer not null default 0,
  created_at timestamptz not null default now(),
  unique (ats_type, board_slug)
);

create table if not exists public.job_ingestion_runs (
  id uuid primary key default gen_random_uuid(),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  status text not null default 'running'
    check (status in ('running','success','partial','failed')),
  sources_attempted integer not null default 0,
  sources_succeeded integer not null default 0,
  jobs_inserted integer not null default 0,
  jobs_updated integer not null default 0,
  error_summary text
);

alter table public.jobs
  add column if not exists first_seen_at timestamptz not null default now(),
  add column if not exists last_seen_at timestamptz not null default now(),
  add column if not exists source_job_id text,
  add column if not exists source_updated_at timestamptz,
  add column if not exists expires_at timestamptz,
  add column if not exists source_id uuid,
  add column if not exists employment_type text,
  add column if not exists salary_text text,
  add column if not exists external_id text,
  add column if not exists freshness_status text not null default 'unverified';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'jobs_source_id_fkey'
      and conrelid = 'public.jobs'::regclass
  ) then
    alter table public.jobs
      add constraint jobs_source_id_fkey
      foreign key (source_id) references public.job_sources(id)
      on delete set null;
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'jobs_freshness_status_check'
      and conrelid = 'public.jobs'::regclass
  ) then
    alter table public.jobs
      add constraint jobs_freshness_status_check
      check (freshness_status in ('within_24h','older','undated','unverified','expired'));
  end if;
end $$;

create index if not exists jobs_first_seen_idx
  on public.jobs (first_seen_at desc);
create index if not exists jobs_source_id_idx
  on public.jobs (source_id);
create index if not exists jobs_fresh_verified_idx
  on public.jobs (posted_date_verified, posted_at desc);
create index if not exists jobs_freshness_idx
  on public.jobs (freshness_status, posted_at desc nulls last);
create index if not exists job_ingestion_runs_started_at_idx
  on public.job_ingestion_runs (started_at desc);

alter table public.job_sources enable row level security;
alter table public.job_ingestion_runs enable row level security;

drop policy if exists "Authenticated users can read job sources" on public.job_sources;
create policy "Authenticated users can read job sources"
  on public.job_sources for select to authenticated using (true);

drop policy if exists "Authenticated users can read ingestion runs" on public.job_ingestion_runs;
create policy "Authenticated users can read ingestion runs"
  on public.job_ingestion_runs for select to authenticated using (true);

grant select on public.job_sources, public.job_ingestion_runs to authenticated;
