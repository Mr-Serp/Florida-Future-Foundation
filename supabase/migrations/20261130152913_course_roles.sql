begin;

create table public.f3_account_roles (
  user_id uuid primary key references auth.users on delete cascade,
  role text not null check (role in ('student', 'faculty', 'admin'))
);

alter table public.f3_account_roles enable row level security;
revoke all on public.f3_account_roles from anon, authenticated;
grant select on public.f3_account_roles to authenticated;
create policy own_role on public.f3_account_roles for select to authenticated
  using (user_id = (select auth.uid()));

create function public.f3_role() returns text
language sql stable security invoker set search_path = ''
as $$
  select case when auth.uid() is not null
    and coalesce(auth.jwt() ->> 'is_anonymous', 'false') = 'false'
    then coalesce((select role from public.f3_account_roles where user_id = auth.uid()), 'student')
  end;
$$;
revoke all on function public.f3_role() from public, anon;
grant execute on function public.f3_role() to authenticated;

create table public.f3_course_members (
  course_code text not null check (course_code ~ '^[1-9][15][0-9]{2}$'),
  user_id uuid not null references auth.users on delete cascade,
  primary key (course_code, user_id)
);
create index f3_course_members_user on public.f3_course_members (user_id, course_code);

create table public.f3_course_materials (
  id uuid primary key default gen_random_uuid(),
  course_code text not null check (course_code ~ '^[1-9][15][0-9]{2}$'),
  author_id uuid default auth.uid() references auth.users on delete set null,
  kind text not null check (kind in ('assignment', 'document')),
  status text not null default 'pending' check (status in ('pending', 'published', 'returned')),
  title text not null check (char_length(trim(title)) between 1 and 160),
  body text not null default '' check (char_length(body) <= 12000),
  filename text,
  file_bytes bytea,
  created_at timestamptz not null default now(),
  unique (id, course_code),
  check (coalesce(octet_length(file_bytes), 0) <= 4194304),
  check ((filename is null and file_bytes is null and kind = 'assignment')
      or (filename is not null and char_length(filename) between 1 and 180 and file_bytes is not null
          and substring(file_bytes from 1 for 5) = decode('255044462d','hex')))
);
create index f3_course_materials_course on public.f3_course_materials (course_code, status, created_at);

create table public.f3_submissions (
  id uuid primary key default gen_random_uuid(),
  course_code text not null,
  assignment_id uuid not null,
  student_id uuid not null default auth.uid() references auth.users on delete cascade,
  body text not null default '' check (char_length(body) <= 12000),
  filename text,
  file_bytes bytea,
  created_at timestamptz not null default now(),
  foreign key (assignment_id, course_code) references public.f3_course_materials (id, course_code) on delete cascade,
  check (coalesce(octet_length(file_bytes), 0) <= 4194304),
  check ((filename is null and file_bytes is null and length(trim(body)) > 0)
      or (filename is not null and char_length(filename) between 1 and 180 and file_bytes is not null
          and substring(file_bytes from 1 for 5) = decode('255044462d','hex')))
);
create index f3_submissions_course_assignment on public.f3_submissions (course_code, assignment_id);
create index f3_submissions_student on public.f3_submissions (student_id);

create table public.f3_site_content (
  slot text primary key check (slot in ('home-title', 'home-intro')),
  body text not null check (char_length(trim(body)) between 1 and 600
    and (slot <> 'home-title' or char_length(body) <= 60))
);

alter table public.f3_course_members enable row level security;
alter table public.f3_course_materials enable row level security;
alter table public.f3_submissions enable row level security;
alter table public.f3_site_content enable row level security;

revoke all on public.f3_course_members, public.f3_course_materials, public.f3_submissions, public.f3_site_content from anon, authenticated;
grant select, insert, delete on public.f3_course_members to authenticated;
grant select, insert, delete on public.f3_course_materials to authenticated;
grant update (title, body, status) on public.f3_course_materials to authenticated;
grant select, insert on public.f3_submissions to authenticated;
grant select on public.f3_site_content to anon, authenticated;
grant insert, update, delete on public.f3_site_content to authenticated;

create policy member_read on public.f3_course_members for select to authenticated
  using (user_id = (select auth.uid()) or (select public.f3_role()) = 'admin');
create policy member_insert on public.f3_course_members for insert to authenticated
  with check ((select public.f3_role()) = 'admin');
create policy member_delete on public.f3_course_members for delete to authenticated
  using ((select public.f3_role()) = 'admin');

create policy materials_read on public.f3_course_materials for select to authenticated
  using ((select public.f3_role()) = 'admin' or (
    ((select public.f3_role()) = 'faculty' or (status = 'published' and (select public.f3_role()) = 'student'))
    and course_code in (select course_code from public.f3_course_members where user_id = (select auth.uid()))
  ));
create policy materials_insert on public.f3_course_materials for insert to authenticated
  with check (author_id = (select auth.uid()) and (
    (select public.f3_role()) = 'admin' or (
      (select public.f3_role()) = 'faculty' and status = 'pending'
      and course_code in (select course_code from public.f3_course_members where user_id = (select auth.uid()))
    )
  ));
create policy materials_update on public.f3_course_materials for update to authenticated
  using ((select public.f3_role()) = 'admin') with check ((select public.f3_role()) = 'admin');
create policy materials_delete on public.f3_course_materials for delete to authenticated
  using ((select public.f3_role()) = 'admin');

create policy submissions_read on public.f3_submissions for select to authenticated
  using ((select public.f3_role()) = 'admin' or (
    course_code in (select course_code from public.f3_course_members where user_id = (select auth.uid()))
    and ((select public.f3_role()) = 'faculty'
      or ((select public.f3_role()) = 'student' and student_id = (select auth.uid())))
  ));
create policy submissions_insert on public.f3_submissions for insert to authenticated
  with check ((select public.f3_role()) = 'student'
    and student_id = (select auth.uid())
    and course_code in (select course_code from public.f3_course_members where user_id = (select auth.uid()))
    and exists (select 1 from public.f3_course_materials material
      where material.id = assignment_id and material.course_code = f3_submissions.course_code
      and material.kind = 'assignment' and material.status = 'published'));

create policy site_content_read on public.f3_site_content for select to anon, authenticated using (true);
create policy site_content_manage on public.f3_site_content for all to authenticated
  using ((select public.f3_role()) = 'admin') with check ((select public.f3_role()) = 'admin');

commit;
