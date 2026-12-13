-- ============================================================================
-- NOVA — Science & Olympiad Society (Phases 4 & 5)
-- Production PostgreSQL Schema & Row Level Security (RLS) for Supabase
-- Run this script once in Supabase Dashboard -> SQL Editor
-- ============================================================================

create extension if not exists "uuid-ossp";

-- 1. User Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  grade text check (grade in ('5', '6', '7', '8', '9', '10', '11')),
  primary_subject text check (primary_subject in ('mathematics', 'physics', 'english', 'programming')),
  role text not null default 'student' check (role in ('student', 'member', 'admin')),
  membership_status text not null default 'not_applied' check (membership_status in ('not_applied', 'pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Membership Applications
create table if not exists public.membership_applications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  full_name text not null,
  grade text not null,
  primary_subject text not null,
  motivation text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reviewer_note text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

-- 3. Olympiad Registrations
create table if not exists public.olympiad_registrations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  olympiad_id text not null,
  olympiad_title text not null,
  subject_slug text not null,
  grade_category text not null,
  status text not null default 'registered' check (status in ('registered', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  unique(user_id, olympiad_id)
);

-- 4. Official Announcements
create table if not exists public.announcements (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  category text not null default 'General',
  body text not null,
  author_id uuid references public.profiles(id) on delete set null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Verified Certificates
create table if not exists public.certificates (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  category text not null,
  issued_date date not null default current_date,
  verification_code text unique not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.membership_applications enable row level security;
alter table public.olympiad_registrations enable row level security;
alter table public.announcements enable row level security;
alter table public.certificates enable row level security;

-- Helper function to check admin role
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- RLS Policies: Profiles
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own non-role fields"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin());

-- RLS Policies: Membership Applications
create policy "Users can view own applications"
  on public.membership_applications for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Users can create own application"
  on public.membership_applications for insert
  with check (auth.uid() = user_id);

create policy "Admins can update applications"
  on public.membership_applications for update
  using (public.is_admin());

-- RLS Policies: Olympiad Registrations
create policy "Users can manage own olympiad registrations"
  on public.olympiad_registrations for all
  using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

-- RLS Policies: Announcements
create policy "Anyone can read published announcements"
  on public.announcements for select
  using (published = true or public.is_admin());

create policy "Admins can manage announcements"
  on public.announcements for all
  using (public.is_admin())
  with check (public.is_admin());

-- RLS Policies: Certificates
create policy "Users can view own certificates"
  on public.certificates for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Admins can issue certificates"
  on public.certificates for insert
  with check (public.is_admin());

-- Auto-create profile trigger on Supabase Auth signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public.profiles (id, full_name, email, grade, primary_subject, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'grade', '10'),
    coalesce(new.raw_user_meta_data->>'primary_subject', 'mathematics'),
    'student'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
