begin;
create schema if not exists f3_private;
revoke all on schema f3_private from public, anon, authenticated;

create table f3_private.account_usernames (
  username text primary key check (username ~ '^[a-z0-9_]{3,30}$'),
  user_id uuid not null unique references auth.users on delete cascade
);

create table f3_private.reserved_usernames (
  username text primary key,
  email text not null unique
);

create function f3_private.register_username() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  requested text := lower(trim(new.raw_user_meta_data ->> 'username'));
begin
  if requested is null or requested !~ '^[a-z0-9_]{3,30}$' then
    raise exception 'A valid username is required';
  end if;
  if exists (
    select 1 from f3_private.reserved_usernames
    where (username = requested and email is distinct from lower(new.email))
       or (email = lower(new.email) and username <> requested)
  ) or (requested = 'admin' and not exists (
    select 1 from f3_private.reserved_usernames where username = requested and email = lower(new.email)
  )) then
    raise exception 'That username is reserved';
  end if;

  insert into f3_private.account_usernames(username, user_id) values (requested, new.id);
  return new;
end;
$$;
revoke all on function f3_private.register_username() from public, anon, authenticated;

create trigger f3_register_username after insert on auth.users
for each row execute function f3_private.register_username();

create function public.f3_username_auth_email(requested_username text) returns text
language sql stable security definer set search_path = ''
as $$
  select u.email from f3_private.account_usernames n
  join auth.users u on u.id = n.user_id where n.username = requested_username
$$;
revoke all on function public.f3_username_auth_email(text) from public, anon, authenticated;
grant execute on function public.f3_username_auth_email(text) to service_role;
commit;
