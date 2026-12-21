drop policy if exists "Users manage own candidate profile" on public.candidate_profiles;
create policy "Users manage own candidate profile" on public.candidate_profiles
for all to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

drop policy if exists "Users manage own resumes" on public.resumes;
create policy "Users manage own resumes" on public.resumes
for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users manage own job matches" on public.job_matches;
create policy "Users manage own job matches" on public.job_matches
for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users manage own applications" on public.applications;
create policy "Users manage own applications" on public.applications
for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Authenticated users can read jobs" on public.jobs;
create policy "Authenticated users can read jobs" on public.jobs
for select to authenticated using (true);

drop policy if exists "Users can upload own resumes" on storage.objects;
create policy "Users can upload own resumes" on storage.objects
for insert to authenticated
with check (bucket_id = 'resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Users can read own resumes" on storage.objects;
create policy "Users can read own resumes" on storage.objects
for select to authenticated
using (bucket_id = 'resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Users can update own resumes" on storage.objects;
create policy "Users can update own resumes" on storage.objects
for update to authenticated
using (bucket_id = 'resumes' and (storage.foldername(name))[1] = (select auth.uid())::text)
with check (bucket_id = 'resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Users can delete own resumes" on storage.objects;
create policy "Users can delete own resumes" on storage.objects
for delete to authenticated
using (bucket_id = 'resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);
