-- Exam learning quality follow-up: current-cycle correction and safe publishing defaults.
-- The detailed NABARD Grade A 2026-27 advertisement supersedes the 2025 pattern snapshot.
alter table public.rbi_gk_lessons drop constraint if exists rbi_gk_lessons_section_check;
alter table public.rbi_gk_lessons add constraint rbi_gk_lessons_section_check
  check (section = any (array['static_gk','general_awareness','esi','finance_management','stream_general','ard']::text[]));

update public.exam_catalog
set current_pattern_year = 2026,
    official_homepage = 'https://www.nabard.org/careers-notices1.aspx?cid=693&id=26',
    updated_at = now()
where exam_code = 'NABARD_GRADE_A';

update public.rbi_gk_syllabus_items
set official_source_url = 'https://www.nabard.org/careers-notices1.aspx?cid=693&id=26',
    phase = 'Prelims and Mains 2026-27'
where exam_code = 'NABARD_GRADE_A';

insert into public.exam_source_registry
  (source_name,source_type,url,authority_level,exam_codes,subjects,verification_policy,enabled,last_verified_at,notes)
values
  ('NABARD Grade A 2026-27 detailed recruitment advertisement','official_exam',
   'https://www.nabard.org/auth/writereaddata/CareerNotices/2144954755Final%20Advertisement%20Grade%20A%20-%202026.pdf',
   1,array['NABARD_GRADE_A'],array['General Awareness','Economic and Social Issues','Agriculture and Rural Development'],
   'Use this detailed advertisement as the current-cycle authority; verify stream-specific syllabus and selection scheme directly.',
   true,now(),'Advertisement No. 06/Grade A/2026-27. Current cycle; published December 2026.')
on conflict (url) do update
set source_name=excluded.source_name,last_verified_at=now(),notes=excluded.notes;

update public.exam_source_registry
set last_verified_at=now(),
    notes=coalesce(notes,'') || ' Current recruitment cycle is 2026-27; this is a previous-cycle reference.'
where source_name='NABARD Grade A 2025 detailed recruitment advertisement';

-- Old feed-generated briefs stay archived until individually fact-checked.
update public.rbi_gk_lessons
set status='archived',updated_at=now()
where section='general_awareness'
  and status='published'
  and quality_status <> 'verified'
  and title not in (
    'RBI as India’s central bank: core functions from zero',
    'SEBI and the securities market: its three-part mandate',
    'NABARD: rural credit, refinance and development mandate'
  );

-- New feed entries are inserted as drafts by rbi-ga-refresh; publication is a review action.
