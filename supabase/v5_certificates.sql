-- ============================================================================
-- NOVA v5 — Certificates Upgrade (Auto PDF + Custom PDF Upload + Public Verify)
-- Run this once in Supabase -> Run SQL
-- ============================================================================

alter table public.certificates
  add column if not exists recipient_name text not null default '',
  add column if not exists file_url text;

-- Allow public certificate verification by verification_code
drop policy if exists "Public can verify certificates" on public.certificates;
create policy "Public can verify certificates"
  on public.certificates for select
  using (true);

drop policy if exists "Admins can delete certificates" on public.certificates;
create policy "Admins can delete certificates"
  on public.certificates for delete
  using (public.is_admin());

-- Create public Storage bucket for uploaded custom PDF certificates
insert into storage.buckets (id, name, public)
values ('certificates', 'certificates', true)
on conflict (id) do nothing;

drop policy if exists "Public can read certificate files" on storage.objects;
create policy "Public can read certificate files"
  on storage.objects for select
  using (bucket_id = 'certificates');

drop policy if exists "Admins can upload certificate files" on storage.objects;
create policy "Admins can upload certificate files"
  on storage.objects for insert
  with check (bucket_id = 'certificates' and public.is_admin());

drop policy if exists "Admins can delete certificate files" on storage.objects;
create policy "Admins can delete certificate files"
  on storage.objects for delete
  using (bucket_id = 'certificates' and public.is_admin());
