-- NOVA v15: NOVA AI Ustoz — Kunlik limit (ai_usage) va xavfsiz RPC
-- Supabase SQL Editor ga nusxalab qo'ying va Run tugmasini bosing.

create table if not exists public.ai_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_date date not null default ((now() at time zone 'Asia/Tashkent')::date),
  question_count integer not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, usage_date)
);

alter table public.ai_usage enable row level security;

drop policy if exists "Users read own ai usage" on public.ai_usage;
create policy "Users read own ai usage"
  on public.ai_usage for select
  to authenticated
  using (user_id = auth.uid());

-- Foydalanuvchining bugungi limitini tekshirish (o'zgartirmasdan)
create or replace function public.get_my_ai_usage()
returns table (
  used_today integer,
  daily_limit integer,
  is_allowed boolean,
  usage_date date
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date := (now() at time zone 'Asia/Tashkent')::date;
  v_role text;
  v_status text;
  v_limit integer := 10;
  v_used integer := 0;
begin
  if v_uid is null then
    return query select 0, 10, false, v_today;
    return;
  end if;

  select p.role, p.membership_status
    into v_role, v_status
  from public.profiles p
  where p.id = v_uid;

  if v_role in ('admin', 'exam_manager', 'mentor', 'content_manager', 'coordinator') then
    v_limit := 50;
  elsif v_status = 'approved' then
    v_limit := 10;
  else
    return query select 0, 0, false, v_today;
    return;
  end if;

  select coalesce(u.question_count, 0)
    into v_used
  from public.ai_usage u
  where u.user_id = v_uid and u.usage_date = v_today;

  return query select coalesce(v_used, 0), v_limit, true, v_today;
end;
$$;

-- Savol berilganda limitni tekshirish va +1 qilish (atomar)
create or replace function public.consume_ai_quota()
returns table (
  allowed boolean,
  used_today integer,
  daily_limit integer,
  reason text
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date := (now() at time zone 'Asia/Tashkent')::date;
  v_role text;
  v_status text;
  v_limit integer := 10;
  v_used integer := 0;
begin
  if v_uid is null then
    return query select false, 0, 0, 'not_authenticated'::text;
    return;
  end if;

  select p.role, p.membership_status
    into v_role, v_status
  from public.profiles p
  where p.id = v_uid;

  if v_role in ('admin', 'exam_manager', 'mentor', 'content_manager', 'coordinator') then
    v_limit := 50;
  elsif v_status = 'approved' then
    v_limit := 10;
  else
    return query select false, 0, 0, 'not_approved'::text;
    return;
  end if;

  insert into public.ai_usage (user_id, usage_date, question_count, updated_at)
  values (v_uid, v_today, 0, now())
  on conflict (user_id, usage_date) do nothing;

  select u.question_count
    into v_used
  from public.ai_usage u
  where u.user_id = v_uid and u.usage_date = v_today
  for update;

  if v_used >= v_limit then
    return query select false, v_used, v_limit, 'limit_reached'::text;
    return;
  end if;

  update public.ai_usage
     set question_count = question_count + 1,
         updated_at = now()
   where user_id = v_uid and usage_date = v_today
   returning question_count into v_used;

  return query select true, v_used, v_limit, 'ok'::text;
end;
$$;

grant usage on schema public to authenticated;
grant select on public.ai_usage to authenticated;
grant execute on function public.get_my_ai_usage() to authenticated;
grant execute on function public.consume_ai_quota() to authenticated;

notify pgrst, 'reload schema';
