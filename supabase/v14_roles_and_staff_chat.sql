-- NOVA v14: Cheklangan Rollar (RBAC), Jamoa sahifasi va Maxfiy Admin/Jamoa Chati
-- Supabase SQL Editor ga nusxalab qo'ying va Run tugmasini bosing.

-- 1. profiles jadvaliga lavozim nomi va yangi rollarni qo'shish
alter table public.profiles
  add column if not exists staff_title text default null;

do $$
declare
  c_name text;
begin
  for c_name in
    select conname
    from pg_constraint
    where conrelid = 'public.profiles'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%role%'
  loop
    execute format('alter table public.profiles drop constraint if exists %I', c_name);
  end loop;
end $$;

alter table public.profiles
  add constraint profiles_role_check
  check (role in ('student', 'member', 'admin', 'exam_manager', 'mentor', 'content_manager', 'coordinator'));

-- 2. Yordamchi funksiyalar
create or replace function public.get_my_role()
returns text
language sql
security definer
set search_path = public
as $$
  select coalesce((select role from public.profiles where id = auth.uid()), 'student');
$$;

create or replace function public.is_nova_staff()
returns boolean
language sql
security definer
set search_path = public
as $$
  select public.get_my_role() in ('admin', 'exam_manager', 'mentor', 'content_manager', 'coordinator');
$$;

-- Ommaviy Jamoa sahifasi uchun xavfsiz funksiya (email oshkor qilinmaydi)
create or replace function public.get_public_team()
returns table (
  id uuid,
  full_name text,
  grade text,
  primary_subject text,
  role text,
  staff_title text
)
language sql
security definer
set search_path = public
as $$
  select
    p.id,
    p.full_name,
    p.grade,
    p.primary_subject,
    p.role,
    p.staff_title
  from public.profiles p
  where p.role in ('admin', 'exam_manager', 'mentor', 'content_manager', 'coordinator')
  order by
    case p.role
      when 'admin' then 1
      when 'exam_manager' then 2
      when 'mentor' then 3
      when 'content_manager' then 4
      when 'coordinator' then 5
      else 6
    end,
    p.full_name asc;
$$;

-- 3. Jamoa a'zolari uchun bo'limlarga mos RLS ruxsatlari
drop policy if exists "Staff can view profiles" on public.profiles;
create policy "Staff can view profiles"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_nova_staff());

drop policy if exists "Admins can update any profile" on public.profiles;
create policy "Admins can update any profile"
  on public.profiles for update
  to authenticated
  using (public.get_my_role() in ('admin', 'coordinator'))
  with check (
    public.get_my_role() = 'admin'
    or (public.get_my_role() = 'coordinator' and role = 'student')
  );

drop policy if exists "Staff manage olympiads" on public.olympiads;
create policy "Staff manage olympiads"
  on public.olympiads for all
  to authenticated
  using (public.get_my_role() in ('admin', 'exam_manager'))
  with check (public.get_my_role() in ('admin', 'exam_manager'));

drop policy if exists "Staff manage sat exams" on public.sat_exams;
create policy "Staff manage sat exams"
  on public.sat_exams for all
  to authenticated
  using (public.get_my_role() in ('admin', 'exam_manager', 'coordinator'))
  with check (public.get_my_role() in ('admin', 'exam_manager', 'coordinator'));

drop policy if exists "Staff view all sat attempts" on public.sat_attempts;
create policy "Staff view all sat attempts"
  on public.sat_attempts for select
  to authenticated
  using (user_id = auth.uid() or public.get_my_role() in ('admin', 'exam_manager', 'coordinator'));

drop policy if exists "Staff manage sat attempts" on public.sat_attempts;
create policy "Staff manage sat attempts"
  on public.sat_attempts for delete
  to authenticated
  using (public.get_my_role() in ('admin', 'exam_manager'));

drop policy if exists "Staff manage challenges" on public.challenges;
create policy "Staff manage challenges"
  on public.challenges for all
  to authenticated
  using (public.get_my_role() in ('admin', 'exam_manager', 'mentor'))
  with check (public.get_my_role() in ('admin', 'exam_manager', 'mentor'));

drop policy if exists "Staff manage lessons" on public.lessons;
create policy "Staff manage lessons"
  on public.lessons for all
  to authenticated
  using (public.get_my_role() in ('admin', 'mentor', 'content_manager'))
  with check (public.get_my_role() in ('admin', 'mentor', 'content_manager'));

drop policy if exists "Staff manage research" on public.research_projects;
create policy "Staff manage research"
  on public.research_projects for all
  to authenticated
  using (public.get_my_role() in ('admin', 'mentor'))
  with check (public.get_my_role() in ('admin', 'mentor'));

drop policy if exists "Staff manage announcements" on public.announcements;
create policy "Staff manage announcements"
  on public.announcements for all
  to authenticated
  using (public.get_my_role() in ('admin', 'content_manager'))
  with check (public.get_my_role() in ('admin', 'content_manager'));

drop policy if exists "Staff manage calendar" on public.exam_calendar;
create policy "Staff manage calendar"
  on public.exam_calendar for all
  to authenticated
  using (public.get_my_role() in ('admin', 'content_manager', 'coordinator'))
  with check (public.get_my_role() in ('admin', 'content_manager', 'coordinator'));

drop policy if exists "Staff manage memberships" on public.membership_applications;
create policy "Staff manage memberships"
  on public.membership_applications for all
  to authenticated
  using (public.get_my_role() in ('admin', 'coordinator'))
  with check (public.get_my_role() in ('admin', 'coordinator'));

drop policy if exists "Staff upload media" on storage.objects;
create policy "Staff upload media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_nova_staff());

drop policy if exists "Staff delete media" on storage.objects;
create policy "Staff delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media' and public.is_nova_staff());

-- 4. Maxfiy Jamoa / Admin Chati (faqat jamoa a'zolari ko'ra oladi)
create table if not exists public.staff_messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id) on delete cascade,
  sender_name text not null,
  sender_role text not null,
  sender_title text default null,
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.staff_messages enable row level security;

drop policy if exists "Only staff read staff messages" on public.staff_messages;
create policy "Only staff read staff messages"
  on public.staff_messages for select
  to authenticated
  using (public.is_nova_staff());

drop policy if exists "Only staff insert staff messages" on public.staff_messages;
create policy "Only staff insert staff messages"
  on public.staff_messages for insert
  to authenticated
  with check (public.is_nova_staff() and sender_id = auth.uid());

drop policy if exists "Admin or sender deletes staff message" on public.staff_messages;
create policy "Admin or sender deletes staff message"
  on public.staff_messages for delete
  to authenticated
  using (public.get_my_role() = 'admin' or sender_id = auth.uid());

grant usage on schema public to anon, authenticated;
grant all on public.staff_messages to authenticated;
grant execute on function public.get_my_role() to authenticated;
grant execute on function public.is_nova_staff() to authenticated;
grant execute on function public.get_public_team() to anon, authenticated;

notify pgrst, 'reload schema';
