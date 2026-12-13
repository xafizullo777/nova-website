-- NOVA v10: Darslar, Video Yechimlar va Rasmlar/Chizmalar (Supabase Storage + o'chirish bilan)
-- Supabase -> SQL Editor -> New query ichiga joylab Run bosing.

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject_slug text not null default 'mathematics',
  grade_category text not null default '5–11-sinflar',
  category text not null default 'Video dars',
  video_url text default null,
  image_url text default null,
  description text not null default '',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.lessons enable row level security;

drop policy if exists "Anyone can view lessons" on public.lessons;
create policy "Anyone can view lessons"
  on public.lessons for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage lessons" on public.lessons;
create policy "Admins can manage lessons"
  on public.lessons for all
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
grant all on public.lessons to anon, authenticated;

-- Public Storage bucket for lesson images & exam geometry diagrams
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "Public can read media files" on storage.objects;
create policy "Public can read media files"
  on storage.objects for select
  using (bucket_id = 'media');

drop policy if exists "Admins can upload media files" on storage.objects;
create policy "Admins can upload media files"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'media'
    and exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

drop policy if exists "Admins can delete media files" on storage.objects;
create policy "Admins can delete media files"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'media'
    and exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

notify pgrst, 'reload schema';
