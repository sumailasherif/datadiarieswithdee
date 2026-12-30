-- DataDiarieswithDee / Emberlern Learning Hub — Supabase Schema & Google OAuth Setup
-- Run this SQL in your Supabase Dashboard -> SQL Editor.
--
-- ============================================================================
-- 1. GOOGLE OAUTH SETUP (Supabase Dashboard -> Authentication -> Providers -> Google)
-- ============================================================================
-- 1) In Google Cloud Console (https://console.cloud.google.com/apis/credentials):
--    - Create an OAuth 2.0 Client ID (Web application).
--    - Add Authorized JavaScript origins:
--        https://datadiarieswithdee.vercel.app
--        https://www.thedatadiarieswithdee.com
--        http://localhost:8000
--    - Add Authorized redirect URI:
--        https://<YOUR-SUPABASE-PROJECT-REF>.supabase.co/auth/v1/callback
--        (e.g. https://agudnmzrbvrqtpsxcugl.supabase.co/auth/v1/callback)
-- 2) Copy the Client ID and Client Secret into Supabase Dashboard:
--    Authentication -> Providers -> Google -> Enable -> Paste Client ID & Secret.
-- 3) In Supabase Dashboard -> Authentication -> URL Configuration:
--    - Site URL: https://datadiarieswithdee.vercel.app (or https://www.thedatadiarieswithdee.com)
--    - Redirect URLs:
--        https://datadiarieswithdee.vercel.app/**
--        https://www.thedatadiarieswithdee.com/**
--        http://localhost:8000/**
--
-- ============================================================================
-- 2. LEARNER PROGRESS TABLE
-- ============================================================================
create table if not exists public.progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  course text not null,
  unit text not null,
  completed_at timestamptz not null default now(),
  unique (user_id, course, unit)
);

alter table public.progress enable row level security;

drop policy if exists "Users can view own progress" on public.progress;
create policy "Users can view own progress"
  on public.progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own progress" on public.progress;
create policy "Users can insert own progress"
  on public.progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own progress" on public.progress;
create policy "Users can update own progress"
  on public.progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own progress" on public.progress;
create policy "Users can delete own progress"
  on public.progress for delete
  using (auth.uid() = user_id);

-- ============================================================================
-- 3. DRILL & CAPSTONE SUBMISSIONS TABLE
-- ============================================================================
create table if not exists public.submissions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  course text not null,
  unit text not null,
  content text not null,
  updated_at timestamptz not null default now(),
  unique (user_id, course, unit)
);

alter table public.submissions enable row level security;

drop policy if exists "Users can view own submissions" on public.submissions;
create policy "Users can view own submissions"
  on public.submissions for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own submissions" on public.submissions;
create policy "Users can insert own submissions"
  on public.submissions for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own submissions" on public.submissions;
create policy "Users can update own submissions"
  on public.submissions for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own submissions" on public.submissions;
create policy "Users can delete own submissions"
  on public.submissions for delete
  using (auth.uid() = user_id);

-- ============================================================================
-- 4. MILESTONE FILE UPLOADS
-- Run this whole section once. It is safe to run again.
-- ============================================================================
-- 4a) Details of the uploaded file, beside the written answer.
alter table public.submissions add column if not exists file_path text;
alter table public.submissions add column if not exists file_name text;
alter table public.submissions add column if not exists file_size bigint;
alter table public.submissions add column if not exists submitted_at timestamptz;
alter table public.submissions alter column content set default '';

-- 4b) A private place for the files. The limit is 5 MB for each file.
insert into storage.buckets (id, name, public, file_size_limit)
values ('milestone-files', 'milestone-files', false, 5242880)
on conflict (id) do update set public = false, file_size_limit = 5242880;

-- 4c) Learners reach only their own folder: <user id>/<course>-<unit>/submission.<type>
--     The fixed path means one file for each milestone, so nobody can fill the storage.
drop policy if exists "Learners add own milestone files" on storage.objects;
create policy "Learners add own milestone files"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'milestone-files'
    and name ~ ('^' || (select auth.uid())::text || '/(01|02|03|04|cyber|writing|health|ai)-(module-(0[1-9]|10)|capstone)/submission\.(pdf|doc|docx|xlsx|csv|sql|ipynb|zip)$')
  );

drop policy if exists "Learners see own milestone files" on storage.objects;
create policy "Learners see own milestone files"
  on storage.objects for select to authenticated
  using (bucket_id = 'milestone-files' and split_part(name, '/', 1) = (select auth.uid())::text);

drop policy if exists "Learners replace own milestone files" on storage.objects;
create policy "Learners replace own milestone files"
  on storage.objects for update to authenticated
  using (bucket_id = 'milestone-files' and split_part(name, '/', 1) = (select auth.uid())::text)
  with check (
    bucket_id = 'milestone-files'
    and name ~ ('^' || (select auth.uid())::text || '/(01|02|03|04|cyber|writing|health|ai)-(module-(0[1-9]|10)|capstone)/submission\.(pdf|doc|docx|xlsx|csv|sql|ipynb|zip)$')
  );

drop policy if exists "Learners remove own milestone files" on storage.objects;
create policy "Learners remove own milestone files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'milestone-files' and split_part(name, '/', 1) = (select auth.uid())::text);

-- 4d) TO REVIEW WORK: copy this into a new SQL Editor query and save it as "Submissions to review".
--     Keep it as a saved query, not a view, because it shows learners' email addresses.
--     To open a file: Storage -> milestone-files -> paste the path from the "file" column.
--
-- select u.email,
--        split_part(o.name, '/', 2) as milestone,
--        s.file_name                as original_name,
--        o.name                     as file,
--        o.updated_at               as submitted
-- from storage.objects o
-- join auth.users u on u.id::text = split_part(o.name, '/', 1)
-- left join public.submissions s on s.user_id = u.id and s.file_path = o.name
-- where o.bucket_id = 'milestone-files'
-- order by o.updated_at desc;

-- ============================================================================
-- 5. TIDY DATA: only real courses and units, and no oversized answers
-- ============================================================================
alter table public.progress drop constraint if exists progress_real_unit;
alter table public.progress add constraint progress_real_unit check (
  course in ('01','02','03','cyber','writing','health','ai')
  and unit ~ '^(welcome|capstone|module-(0[1-9]|10))$'
);
alter table public.submissions drop constraint if exists submissions_real_unit;
alter table public.submissions add constraint submissions_real_unit check (
  course in ('01','02','03','cyber','writing','health','ai')
  and unit ~ '^(capstone|module-(0[1-9]|10))$'
  and length(content) <= 20000
);

-- ============================================================================
-- 6. CERTIFICATES
-- A learner can read their own. Nobody can write one directly: issue_certificate checks first.
-- ============================================================================
create table if not exists public.certificates (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  course text not null,
  learner_name text not null,
  issued_at timestamptz not null default now(),
  unique (user_id, course)
);
alter table public.certificates enable row level security;

drop policy if exists "Users can view own certificates" on public.certificates;
create policy "Users can view own certificates"
  on public.certificates for select to authenticated
  using ((select auth.uid()) = user_id);

-- Every module done, the capstone done, and the capstone submitted. The name is set once.
-- If a course gains a module, change its number here and in COURSES in auth.js.
create or replace function public.issue_certificate(p_course text, p_name text)
returns public.certificates
language plpgsql security definer set search_path = ''
as $$
declare
  me uuid := auth.uid();
  needed int := case p_course
    when '01' then 10 when '02' then 10 when '03' then 10 when 'cyber' then 8
    when 'writing' then 1 when 'health' then 5 when 'ai' then 8 end;
  finished int;
  clean_name text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  made public.certificates;
begin
  if me is null then raise exception 'SIGN_IN'; end if;
  if needed is null then raise exception 'NO_COURSE'; end if;

  select * into made from public.certificates c where c.user_id = me and c.course = p_course;
  if found then return made; end if;

  select count(*) into finished from public.progress p
  where p.user_id = me and p.course = p_course
    and (p.unit = 'capstone' or (p.unit like 'module-%' and right(p.unit, 2)::int <= needed));
  if finished < needed + 1 then raise exception 'NOT_FINISHED'; end if;

  if not exists (
    select 1 from public.submissions s
    where s.user_id = me and s.course = p_course and s.unit = 'capstone'
      and (s.file_path is not null or btrim(s.content) <> '')
  ) then raise exception 'NO_CAPSTONE'; end if;

  if length(clean_name) not between 2 and 60 then raise exception 'NAME'; end if;

  insert into public.certificates (id, user_id, course, learner_name)
  values ('EMB-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)), me, p_course, clean_name)
  on conflict (user_id, course) do update set course = excluded.course
  returning * into made;
  return made;
end $$;
revoke all on function public.issue_certificate(text, text) from public, anon;
grant execute on function public.issue_certificate(text, text) to authenticated;

-- Anyone with a certificate ID can check it. It gives the name, course and date, and nothing else.
create or replace function public.verify_certificate(p_id text)
returns table (learner_name text, course text, issued_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select c.learner_name, c.course, c.issued_at from public.certificates c where c.id = upper(btrim(p_id));
$$;
revoke all on function public.verify_certificate(text) from public;
grant execute on function public.verify_certificate(text) to anon, authenticated;

-- ============================================================================
-- 7. KEEP-AWAKE CALL
-- Free projects are paused when nobody uses them. A small daily job calls this.
-- ============================================================================
create or replace function public.ping() returns text
language sql stable set search_path = '' as $$ select 'ok'::text $$;
grant execute on function public.ping() to anon, authenticated;
