-- RBI Grade B Phase I mock questions may use four or five answer choices.
-- The UI already renders the options array dynamically; the old database
-- constraint incorrectly rejected valid four-option MCQs.
alter table public.rbi_gk_mock_test_questions
  drop constraint if exists rbi_gk_mock_test_questions_options_check;

alter table public.rbi_gk_mock_test_questions
  add constraint rbi_gk_mock_test_questions_options_check
  check (
    jsonb_typeof(options) = 'array'
    and jsonb_array_length(options) between 4 and 5
  );
