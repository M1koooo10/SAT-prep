-- The service role reaches these tables only after API authorization.
create table public.questions (
 id text primary key, content jsonb not null check (jsonb_typeof(content)='object'),
 published boolean not null default false, reviewed_by uuid references auth.users on delete set null
);
create table public.test_attempts (
 id uuid primary key default gen_random_uuid(), student_id uuid not null references auth.users on delete cascade,
 created_at timestamptz not null default now(), finished boolean not null default false,
 touched_at timestamptz not null default now(), version integer not null default 0, state jsonb not null, catalog jsonb not null
);
create unique index one_active_attempt on public.test_attempts(student_id) where not finished;
create index attempt_history on public.test_attempts(student_id,created_at desc);
alter table public.questions enable row level security;
alter table public.test_attempts enable row level security;
revoke all on public.questions,public.test_attempts from anon,authenticated;
grant select,insert,update,delete on public.questions,public.test_attempts to service_role;

