-- Run with a privileged SQL connection after applying the migration.
begin;
insert into auth.users (id, email) values
  ('e372fc11-243d-4111-930a-f0c4adcc0101', 'f3-student-fixture@example.invalid'),
  ('e372fc11-243d-4111-930a-f0c4adcc0102', 'f3-faculty-fixture@example.invalid'),
  ('e372fc11-243d-4111-930a-f0c4adcc0103', 'f3-admin-fixture@example.invalid'),
  ('e372fc11-243d-4111-930a-f0c4adcc0104', 'f3-other-fixture@example.invalid');
insert into public.f3_account_roles values
  ('e372fc11-243d-4111-930a-f0c4adcc0102', 'faculty'),
  ('e372fc11-243d-4111-930a-f0c4adcc0103', 'admin');

set local role authenticated;
select set_config('request.jwt.claim.sub','e372fc11-243d-4111-930a-f0c4adcc0103',true);
insert into public.f3_course_members values
  ('8599','e372fc11-243d-4111-930a-f0c4adcc0101'),
  ('8599','e372fc11-243d-4111-930a-f0c4adcc0102'),
  ('8599','e372fc11-243d-4111-930a-f0c4adcc0104');
insert into public.f3_course_materials (course_code,kind,title,status)
values ('7599','assignment','Out-of-course fixture','published');
insert into public.f3_site_content (slot,body) values ('home-title','Fixture')
on conflict (slot) do update set body = excluded.body;

select set_config('request.jwt.claim.sub','e372fc11-243d-4111-930a-f0c4adcc0102',true);
insert into public.f3_course_materials (id,course_code,kind,title) values
  ('e372fc11-243d-4111-930a-f0c4adcc0201','8599','assignment','Pending fixture');
insert into public.f3_course_materials (course_code,kind,title,filename,file_bytes)
values ('8599','document','Document fixture','fixture.pdf',decode('255044462d','hex'));
do $$
begin
  if public.f3_role() <> 'faculty' then raise exception 'Faculty role unavailable'; end if;
  if (select count(*) from public.f3_course_materials where course_code = '8599') <> 2 then
    raise exception 'Faculty cannot read departmental queue';
  end if;
  update public.f3_course_materials set status = 'published' where id = 'e372fc11-243d-4111-930a-f0c4adcc0201';
  if found then raise exception 'Faculty can approve materials'; end if;
  begin
    insert into public.f3_course_materials (course_code,kind,title,status)
    values ('8599','assignment','Invalid','published');
    raise exception 'Faculty can publish directly';
  exception when insufficient_privilege then null;
  end;
end $$;

select set_config('request.jwt.claim.sub','e372fc11-243d-4111-930a-f0c4adcc0101',true);
do $$
begin
  if public.f3_role() <> 'student' then raise exception 'Default role is not student'; end if;
  if exists(select from public.f3_course_materials where course_code in ('7599','8599')) then
    raise exception 'Student can read pending or out-of-course material';
  end if;
  begin
    insert into public.f3_account_roles values (auth.uid(),'admin');
    raise exception 'Student can promote self';
  exception when insufficient_privilege then null;
  end;
  update public.f3_site_content set body = 'Invalid' where slot = 'home-title';
  if found then raise exception 'Student can edit site copy'; end if;
end $$;

select set_config('request.jwt.claim.sub','e372fc11-243d-4111-930a-f0c4adcc0103',true);
update public.f3_course_materials set status = 'published' where course_code = '8599';

select set_config('request.jwt.claim.sub','e372fc11-243d-4111-930a-f0c4adcc0101',true);
insert into public.f3_submissions (course_code,assignment_id,body) values
  ('8599','e372fc11-243d-4111-930a-f0c4adcc0201','Example response');
do $$
begin
  if (select count(*) from public.f3_submissions where course_code = '8599') <> 1 then raise exception 'Student cannot read own submission'; end if;
  if not exists (select from public.f3_course_materials where course_code = '8599' and kind = 'document' and file_bytes is not null) then
    raise exception 'Enrolled student cannot read a published PDF';
  end if;
end $$;
select set_config('request.jwt.claim.sub','e372fc11-243d-4111-930a-f0c4adcc0104',true);
do $$ begin
  if exists(select from public.f3_submissions where course_code = '8599') then raise exception 'Peer submission exposed'; end if;
end $$;

select set_config('request.jwt.claim.sub','e372fc11-243d-4111-930a-f0c4adcc0102',true);
do $$ begin
  if not exists(select from public.f3_submissions where course_code = '8599') then raise exception 'Faculty cannot read assigned submissions'; end if;
  delete from public.f3_course_materials where course_code = '8599';
  if found then raise exception 'Faculty can delete materials'; end if;
end $$;

select set_config('request.jwt.claim.sub','e372fc11-243d-4111-930a-f0c4adcc0103',true);
delete from public.f3_course_materials where course_code = '8599';
do $$ begin
  if exists(select from public.f3_course_materials where course_code = '8599') then raise exception 'Admin could not delete material'; end if;
end $$;
set local role anon;
do $$ begin
  if not exists(select from public.f3_site_content where slot = 'home-title') then raise exception 'Homepage copy is unavailable'; end if;
  begin
    perform 1 from public.f3_course_materials;
    raise exception 'Anonymous user has access to workspace materials';
  exception when insufficient_privilege then null;
  end;
end $$;
rollback;
