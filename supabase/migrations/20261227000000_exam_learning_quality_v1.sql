-- Exam-specific learning architecture v1.
-- Additive migration: preserves existing RBI lessons, questions and progress.

create table if not exists public.exam_catalog (
  id uuid primary key default gen_random_uuid(),
  exam_code text not null unique,
  exam_name text not null,
  recruiting_body text not null,
  exam_level text not null default 'national',
  active boolean not null default true,
  current_pattern_year integer,
  official_homepage text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.exam_question_styles (
  id uuid primary key default gen_random_uuid(),
  style_code text not null unique,
  style_name text not null,
  response_mode text not null check (response_mode in ('objective','descriptive','mixed')),
  description text not null,
  example_structure jsonb not null default '{}'::jsonb,
  applicable_exams text[] not null default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.exam_source_registry (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  source_type text not null check (source_type in ('official_exam','official_regulator','official_government','international_org','previous_year_paper','coaching_institute','news')),
  url text not null unique,
  authority_level smallint not null check (authority_level between 1 and 6),
  exam_codes text[] not null default '{}',
  subjects text[] not null default '{}',
  verification_policy text not null default 'Cross-check facts against primary official source',
  enabled boolean not null default true,
  last_verified_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.exam_lesson_sections (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.rbi_gk_lessons(id) on delete cascade,
  section_order integer not null,
  section_type text not null check (section_type in ('concept','background','worked_example','exam_connection','question_checkpoint','revision','descriptive_practice')),
  heading text not null,
  content text not null,
  question_ids uuid[] not null default '{}',
  estimated_minutes integer not null default 2,
  created_at timestamptz not null default now(),
  unique(lesson_id, section_order)
);

alter table public.rbi_gk_syllabus_items
  add column if not exists exam_code text not null default 'RBI_GRADE_B',
  add column if not exists stream text not null default 'GENERAL',
  add column if not exists phase text,
  add column if not exists official_source_url text;

alter table public.rbi_gk_syllabus_items drop constraint if exists rbi_gk_syllabus_items_section_check;
alter table public.rbi_gk_syllabus_items add constraint rbi_gk_syllabus_items_section_check
  check (section = any (array['static_gk','general_awareness','esi','finance_management','stream_general','ard']::text[]));

alter table public.rbi_gk_lessons
  add column if not exists exam_codes text[] not null default array['RBI_GRADE_B']::text[],
  add column if not exists syllabus_item_ids uuid[] not null default '{}',
  add column if not exists importance_level text not null default 'medium',
  add column if not exists content_kind text not null default 'concept',
  add column if not exists source_tier smallint not null default 4,
  add column if not exists fact_check_notes text,
  add column if not exists audio_script text,
  add column if not exists audio_duration_seconds integer;

alter table public.rbi_gk_questions
  add column if not exists exam_codes text[] not null default array['RBI_GRADE_B']::text[],
  add column if not exists paper_code text,
  add column if not exists question_style text not null default 'single_correct',
  add column if not exists exam_year integer,
  add column if not exists provenance text not null default 'original_practice',
  add column if not exists source_reference text,
  add column if not exists difficulty_band text,
  add column if not exists marks numeric(5,2),
  add column if not exists negative_marks numeric(5,2),
  add column if not exists answer_status text not null default 'needs_review';

alter table public.rbi_gk_questions alter column provenance set default 'unclassified';
update public.rbi_gk_questions set provenance='legacy_unverified', answer_status='needs_audit' where provenance='original_practice';

create index if not exists idx_exam_syllabus_exam_phase on public.rbi_gk_syllabus_items(exam_code,phase,subject);
create index if not exists idx_exam_questions_exam_style on public.rbi_gk_questions using gin(exam_codes);
create index if not exists idx_exam_questions_style on public.rbi_gk_questions(question_style);
create index if not exists idx_exam_lessons_exam_codes on public.rbi_gk_lessons using gin(exam_codes);
create index if not exists idx_exam_lesson_sections_lesson on public.exam_lesson_sections(lesson_id,section_order);

alter table public.exam_catalog enable row level security;
alter table public.exam_question_styles enable row level security;
alter table public.exam_source_registry enable row level security;
alter table public.exam_lesson_sections enable row level security;

create policy "Authenticated users can read exam catalog" on public.exam_catalog for select to authenticated using (true);
create policy "Authenticated users can read question styles" on public.exam_question_styles for select to authenticated using (true);
create policy "Authenticated users can read source registry" on public.exam_source_registry for select to authenticated using (true);
create policy "Authenticated users can read lesson sections" on public.exam_lesson_sections for select to authenticated using (true);

insert into public.exam_catalog (exam_code,exam_name,recruiting_body,current_pattern_year,official_homepage) values
('RBI_GRADE_B','RBI Grade B Officer','Reserve Bank of India',2026,'https://www.rbi.org.in/'),
('SEBI_GRADE_A','SEBI Grade A Officer','Securities and Exchange Board of India',2025,'https://www.sebi.gov.in/'),
('NABARD_GRADE_A','NABARD Grade A Assistant Manager','National Bank for Agriculture and Rural Development',2026,'https://www.nabard.org/')
on conflict (exam_code) do nothing;

-- The production database was migrated and seeded during the implementation session.
-- Question styles and source registry seed rows are documented in docs/exam-learning-quality-v1.md.
