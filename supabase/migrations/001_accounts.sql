create table public.profiles (id uuid primary key references auth.users on delete cascade, display_name text check (length(display_name)<=60));
grant select,insert,update,delete on public.profiles to authenticated;
alter table public.profiles enable row level security;
create policy own_profile on public.profiles for all to authenticated using (id=(select auth.uid())) with check (id=(select auth.uid()));
create table public.tutor_usage (student_id uuid references auth.users on delete cascade, hour timestamptz not null, requests integer not null check(requests between 1 and 20), primary key(student_id,hour));
alter table public.tutor_usage enable row level security;
grant select,insert,update on public.tutor_usage to service_role;
revoke all on public.tutor_usage from anon, authenticated;
create function public.consume_tutor_request(student uuid) returns boolean language plpgsql security invoker set search_path='' as $$
declare accepted integer;
begin
insert into public.tutor_usage as u values(student,date_trunc('hour',now()),1)
on conflict(student_id,hour) do update set requests=u.requests+1 where u.requests<20 returning requests into accepted;
return accepted is not null;
end; $$;
revoke all on function public.consume_tutor_request(uuid) from public, anon, authenticated;
grant execute on function public.consume_tutor_request(uuid) to service_role;

