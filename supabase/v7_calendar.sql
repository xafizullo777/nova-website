-- ============================================================================
-- NOVA v7 — Imtihon va Tanlovlar Kalendari (Countdown Calendar)
-- Run this once in Supabase -> Run SQL
-- ============================================================================

create table if not exists public.exam_calendar (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  category text not null default 'Olimpiada',
  event_date date not null,
  deadline_date date,
  link_url text,
  note text not null default '',
  created_at timestamptz not null default now()
);

alter table public.exam_calendar enable row level security;

grant all on table public.exam_calendar to anon, authenticated;

drop policy if exists "Public can view calendar" on public.exam_calendar;
create policy "Public can view calendar"
  on public.exam_calendar for select
  using (true);

drop policy if exists "Admins can insert calendar" on public.exam_calendar;
create policy "Admins can insert calendar"
  on public.exam_calendar for insert
  with check (public.is_admin());

drop policy if exists "Admins can update calendar" on public.exam_calendar;
create policy "Admins can update calendar"
  on public.exam_calendar for update
  using (public.is_admin());

drop policy if exists "Admins can delete calendar" on public.exam_calendar;
create policy "Admins can delete calendar"
  on public.exam_calendar for delete
  using (public.is_admin());

notify pgrst, 'reload schema';
