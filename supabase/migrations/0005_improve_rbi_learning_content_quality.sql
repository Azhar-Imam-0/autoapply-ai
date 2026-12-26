alter table public.rbi_gk_lessons
  add column if not exists beginner_explanation text,
  add column if not exists background_context text,
  add column if not exists exam_relevance text,
  add column if not exists key_takeaways jsonb not null default '[]'::jsonb,
  add column if not exists learning_objectives jsonb not null default '[]'::jsonb,
  add column if not exists difficulty text not null default 'beginner',
  add column if not exists estimated_minutes integer not null default 12,
  add column if not exists quality_status text not null default 'needs_review',
  add column if not exists last_verified_at timestamptz,
  add column if not exists content_version integer not null default 1;

alter table public.rbi_gk_lessons
  drop constraint if exists rbi_gk_lessons_difficulty_check,
  add constraint rbi_gk_lessons_difficulty_check
    check (difficulty in ('beginner','intermediate','advanced')),
  drop constraint if exists rbi_gk_lessons_quality_status_check,
  add constraint rbi_gk_lessons_quality_status_check
    check (quality_status in ('needs_review','verified','draft'));

alter table public.rbi_gk_questions
  add column if not exists difficulty text not null default 'moderate',
  add column if not exists why_others_wrong text,
  add column if not exists source_url text,
  add column if not exists exam_tag text;

create index if not exists rbi_gk_lessons_section_status_date_idx
  on public.rbi_gk_lessons(section,status,published_at desc);
create index if not exists rbi_gk_lessons_topic_idx
  on public.rbi_gk_lessons(topic_id);
create index if not exists rbi_gk_questions_lesson_idx
  on public.rbi_gk_questions(lesson_id);
