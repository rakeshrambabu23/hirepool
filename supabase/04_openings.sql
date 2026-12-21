-- Run after 01, 02, 03 in Supabase SQL Editor. Safe to run twice.
create table if not exists public.openings (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 120),
  company text check (char_length(company) <= 120),
  category text not null check (category in ('NDT','Software','Other')),
  location text not null check (char_length(location) between 2 and 100),
  experience text check (char_length(experience) <= 60),
  salary text check (char_length(salary) <= 60),
  description text not null check (char_length(description) between 10 and 5000),
  apply_to text not null check (char_length(apply_to) <= 300 and apply_to ~* '^(https://\S+|[^@\s]+@[^@\s]+\.[^@\s]+|\+[0-9]{8,15})$'),
  last_date date,
  status text not null default 'Open' check (status in ('Open','Closed')),
  created_at timestamptz not null default now()
);
alter table public.openings enable row level security;
revoke all on public.openings from anon, authenticated;
grant select on public.openings to anon;
grant select, insert, update, delete on public.openings to authenticated;

drop policy if exists openings_public on public.openings;
create policy openings_public on public.openings for select to anon, authenticated
  using (status = 'Open' and (last_date is null or last_date >= public.today_ist()));
drop policy if exists openings_admin on public.openings;
create policy openings_admin on public.openings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
