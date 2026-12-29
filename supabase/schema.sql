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
