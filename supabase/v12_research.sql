-- NOVA v12: Tadqiqotlar (Admin moderatsiyasi bilan jonli ilmiy loyihalar)
-- Supabase SQL Editor ga nusxalab qo'ying va Run tugmasini bosing.

create table if not exists public.research_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Ilmiy loyiha',
  subject_slug text not null default 'mathematics',
  author_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  author_grade text not null default '',
  summary text not null,
  link_url text default null,
  image_url text default null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.research_projects enable row level security;

drop policy if exists "Anyone can view approved research" on public.research_projects;
create policy "Anyone can view approved research"
  on public.research_projects for select
  to anon, authenticated
  using (status = 'approved');

drop policy if exists "Authors can view own research" on public.research_projects;
create policy "Authors can view own research"
  on public.research_projects for select
  to authenticated
  using (author_id = auth.uid());

drop policy if exists "Students submit pending research only" on public.research_projects;
create policy "Students submit pending research only"
  on public.research_projects for insert
  to authenticated
  with check (
    author_id = auth.uid()
    and status = 'pending'
    and image_url is null
  );

drop policy if exists "Admins manage all research" on public.research_projects;
create policy "Admins manage all research"
  on public.research_projects for all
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

grant usage on schema public to anon, authenticated;
grant all on public.research_projects to anon, authenticated;

notify pgrst, 'reload schema';
