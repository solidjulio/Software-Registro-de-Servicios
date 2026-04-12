create extension if not exists pgcrypto;

create table if not exists public.cases (
  id uuid primary key default gen_random_uuid(),
  case_number text not null unique,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  status text not null default 'Recibido',
  priority text not null default 'Media',
  student_first_name text not null,
  student_last_name text not null,
  student_number text not null,
  academic_program text not null,
  email text not null,
  phone text not null,
  service_type text not null,
  related_course text,
  issue_description text not null,
  public_message text not null default ''
);

alter table public.cases
add column if not exists public_message text not null default '';

create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.internal_notes (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cases(id) on delete cascade,
  author text not null default 'Administrador',
  content text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists cases_created_at_idx on public.cases(created_at desc);
create index if not exists cases_student_number_idx on public.cases(student_number);
create index if not exists admin_users_user_id_idx on public.admin_users(user_id);
create index if not exists internal_notes_case_id_idx on public.internal_notes(case_id);

alter table public.cases enable row level security;
alter table public.admin_users enable row level security;
alter table public.internal_notes enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
      and is_active = true
  );
$$;

create or replace function public.lookup_student_case(
  p_case_number text,
  p_first_name text,
  p_last_name text,
  p_student_number text,
  p_email text,
  p_academic_program text
)
returns table (
  case_number text,
  status text,
  created_at timestamptz,
  updated_at timestamptz,
  service_type text,
  related_course text,
  public_message text,
  student_name text
)
language sql
stable
security definer
set search_path = public
as $$
  select
    c.case_number,
    c.status,
    c.created_at,
    c.updated_at,
    c.service_type,
    c.related_course,
    c.public_message,
    concat(c.student_first_name, ' ', c.student_last_name) as student_name
  from public.cases c
  where lower(c.student_first_name) = lower(trim(p_first_name))
    and lower(c.student_last_name) = lower(trim(p_last_name))
    and lower(c.student_number) = lower(trim(p_student_number))
    and lower(c.email) = lower(trim(p_email))
    and lower(c.academic_program) = lower(trim(p_academic_program))
    and (
      p_case_number is null
      or trim(p_case_number) = ''
      or lower(c.case_number) = lower(trim(p_case_number))
    )
  order by c.created_at desc;
$$;

drop policy if exists "Public can insert cases" on public.cases;
create policy "Public can insert cases"
on public.cases
for insert
to anon, authenticated
with check (true);

drop policy if exists "Authenticated can read cases" on public.cases;
create policy "Authenticated can read cases"
on public.cases
for select
to authenticated
using (public.is_admin());

drop policy if exists "Authenticated can update cases" on public.cases;
create policy "Authenticated can update cases"
on public.cases
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admin can read own admin record" on public.admin_users;
create policy "Admin can read own admin record"
on public.admin_users
for select
to authenticated
using (user_id = auth.uid());

drop policy if exists "Authenticated can read internal notes" on public.internal_notes;
create policy "Authenticated can read internal notes"
on public.internal_notes
for select
to authenticated
using (public.is_admin());

drop policy if exists "Authenticated can insert internal notes" on public.internal_notes;
create policy "Authenticated can insert internal notes"
on public.internal_notes
for insert
to authenticated
with check (public.is_admin());
