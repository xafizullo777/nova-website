-- NOVA v9: Digital SAT (Bluebook-style) Online Exam & Anti-Cheat Tables
-- Paste into Supabase SQL Editor and press Run.

create table if not exists public.sat_exams (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject_slug text not null default 'mathematics',
  grade_category text not null default '5–11-sinflar',
  duration_minutes integer not null default 45,
  max_tab_switches integer not null default 1,
  linked_olympiad_id text default null,
  questions jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.sat_exams add column if not exists linked_olympiad_id text default null;

create table if not exists public.sat_attempts (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.sat_exams(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  student_name text not null,
  student_grade text not null default '10',
  answers jsonb not null default '{}'::jsonb,
  score integer not null default 0,
  total_questions integer not null default 0,
  time_spent_seconds integer not null default 0,
  tab_switches integer not null default 0,
  terminated_by_anticheat boolean not null default false,
  submitted_at timestamptz not null default now(),
  unique(exam_id, user_id)
);

alter table public.sat_exams enable row level security;
alter table public.sat_attempts enable row level security;

drop policy if exists "Anyone can view active sat exams" on public.sat_exams;
create policy "Anyone can view active sat exams"
  on public.sat_exams for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Admins can manage sat exams" on public.sat_exams;
create policy "Admins can manage sat exams"
  on public.sat_exams for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

drop policy if exists "Students view own attempts or admins view all" on public.sat_attempts;
create policy "Students view own attempts or admins view all"
  on public.sat_attempts for select
  to authenticated
  using (
    user_id = auth.uid()
    or exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

drop policy if exists "Students insert own sat attempt" on public.sat_attempts;
create policy "Students insert own sat attempt"
  on public.sat_attempts for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists "Admins can delete sat attempts" on public.sat_attempts;
create policy "Admins can delete sat attempts"
  on public.sat_attempts for delete
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

grant usage on schema public to anon, authenticated;
grant all on public.sat_exams to anon, authenticated;
grant all on public.sat_attempts to anon, authenticated;

notify pgrst, 'reload schema';
