-- Run once in this project's Supabase SQL Editor.
begin;
create table public.student_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null check (length(key) between 1 and 200),
  value text not null check (octet_length(value) <= 150000),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table public.student_state enable row level security;
revoke all on public.student_state from public, anon, authenticated;
grant select, insert, update on public.student_state to authenticated;
create policy "Students read their own state" on public.student_state
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Students insert their own state" on public.student_state
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Students update their own state" on public.student_state
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create function public.stamp_student_state() returns trigger
  language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end;
$$;
create trigger stamp_student_state before update on public.student_state
  for each row execute function public.stamp_student_state();
commit;
