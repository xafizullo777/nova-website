-- NOVA v11: Haftalik Challenge + Xavfsiz Reyting (Shaxsiy sinf bo'yicha & Sinflar bellashuvi)
-- Supabase SQL Editor ga nusxalab qo'ying va Run tugmasini bosing.

alter table public.sat_attempts
  add column if not exists weighted_score numeric;

create table if not exists public.challenges (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject_slug text not null default 'mathematics',
  grade_category text not null default '5–11-sinflar',
  prompt text not null,
  image_url text default null,
  accepted_answers text[] not null default '{}'::text[],
  points integer not null default 10,
  hint text default null,
  explanation text default null,
  is_active boolean not null default true,
  ends_at timestamptz default null,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.challenge_submissions (
  id uuid primary key default gen_random_uuid(),
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  student_name text not null,
  student_grade text not null default '10',
  answer text not null,
  is_correct boolean not null default false,
  points_awarded integer not null default 0,
  created_at timestamptz not null default now(),
  unique(challenge_id, user_id)
);

alter table public.challenges enable row level security;
alter table public.challenge_submissions enable row level security;

drop policy if exists "Anyone can view active challenges" on public.challenges;
create policy "Anyone can view active challenges"
  on public.challenges for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Admins can manage challenges" on public.challenges;
create policy "Admins can manage challenges"
  on public.challenges for all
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

drop policy if exists "Students view own challenge submissions or admins view all" on public.challenge_submissions;
create policy "Students view own challenge submissions or admins view all"
  on public.challenge_submissions for select
  to authenticated
  using (
    user_id = auth.uid()
    or exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

drop policy if exists "Students insert own challenge submission" on public.challenge_submissions;
create policy "Students insert own challenge submission"
  on public.challenge_submissions for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists "Admins can delete challenge submissions" on public.challenge_submissions;
create policy "Admins can delete challenge submissions"
  on public.challenge_submissions for delete
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Xavfsiz reyting funksiyasi: test javoblarini (answers) oshkor qilmasdan faqat ballarni qaytaradi
create or replace function public.get_leaderboard_exam_scores()
returns table (
  exam_id uuid,
  user_id uuid,
  student_name text,
  student_grade text,
  score integer,
  weighted_score numeric,
  total_questions integer,
  time_spent_seconds integer,
  submitted_at timestamptz
)
language sql
security definer
set search_path = public
as $$
  select
    a.exam_id,
    a.user_id,
    a.student_name,
    a.student_grade,
    a.score,
    coalesce(a.weighted_score, a.score::numeric) as weighted_score,
    a.total_questions,
    a.time_spent_seconds,
    a.submitted_at
  from public.sat_attempts a
  where coalesce(a.terminated_by_anticheat, false) = false
  order by a.submitted_at desc;
$$;

-- Xavfsiz challenge reyting funksiyasi: o'quvchi yozgan javob matnini oshkor qilmaydi
create or replace function public.get_leaderboard_challenge_scores()
returns table (
  challenge_id uuid,
  user_id uuid,
  student_name text,
  student_grade text,
  is_correct boolean,
  points_awarded integer,
  created_at timestamptz
)
language sql
security definer
set search_path = public
as $$
  select
    s.challenge_id,
    s.user_id,
    s.student_name,
    s.student_grade,
    s.is_correct,
    s.points_awarded,
    s.created_at
  from public.challenge_submissions s
  order by s.created_at desc;
$$;

grant usage on schema public to anon, authenticated;
grant all on public.challenges to anon, authenticated;
grant all on public.challenge_submissions to anon, authenticated;
grant execute on function public.get_leaderboard_exam_scores() to anon, authenticated;
grant execute on function public.get_leaderboard_challenge_scores() to anon, authenticated;

notify pgrst, 'reload schema';
