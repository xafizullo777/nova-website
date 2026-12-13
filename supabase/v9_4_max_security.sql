-- NOVA v9.4: Maksimal Himoyalangan Olimpiada Rejimi (v9.3 + Xona Yo'qlamasi + Finalchilar Qulfi)
-- Supabase -> SQL Editor -> New query ichiga joylab Run bosing.

alter table public.sat_exams add column if not exists starts_at timestamptz default null;
alter table public.sat_exams add column if not exists ends_at timestamptz default null;
alter table public.sat_exams add column if not exists access_code text default null;
alter table public.sat_exams add column if not exists reveal_answers boolean not null default false;
alter table public.sat_exams add column if not exists reveal_delay_minutes integer not null default 60;
alter table public.sat_exams add column if not exists shuffle_questions boolean not null default true;
alter table public.sat_exams add column if not exists require_approved_member boolean not null default false;
alter table public.sat_exams add column if not exists require_whitelist boolean not null default false;
alter table public.sat_exams add column if not exists allowed_user_ids text[] not null default '{}'::text[];

notify pgrst, 'reload schema';
