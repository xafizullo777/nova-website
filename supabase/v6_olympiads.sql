-- ============================================================================
-- NOVA v6 — Real Olympiads Management Table (Admin Create / Delete + Public Read)
-- Run this once in Supabase -> Run SQL
-- ============================================================================

create table if not exists public.olympiads (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  subject_slug text not null default 'mathematics',
  grade_category text not null default '5–11',
  schedule_label text not null,
  deadline_label text not null,
  format_label text not null default 'Yozma tahliliy bosqich',
  description text not null default '',
  status text not null default 'Ochiq',
  created_at timestamptz not null default now()
);

alter table public.olympiads enable row level security;

drop policy if exists "Public can view olympiads" on public.olympiads;
create policy "Public can view olympiads"
  on public.olympiads for select
  using (true);

drop policy if exists "Admins can insert olympiads" on public.olympiads;
create policy "Admins can insert olympiads"
  on public.olympiads for insert
  with check (public.is_admin());

drop policy if exists "Admins can update olympiads" on public.olympiads;
create policy "Admins can update olympiads"
  on public.olympiads for update
  using (public.is_admin());

drop policy if exists "Admins can delete olympiads" on public.olympiads;
create policy "Admins can delete olympiads"
  on public.olympiads for delete
  using (public.is_admin());
