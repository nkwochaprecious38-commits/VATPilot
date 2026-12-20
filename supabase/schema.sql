-- VATPilot schema. Run once in the Supabase SQL editor (Project -> SQL Editor -> New query).
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text, home_state text,
  created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text check (plan in ('starter','growth','scale')),
  status text not null default 'inactive',
  stripe_customer_id text, stripe_subscription_id text, last_session_id text,
  current_period_end timestamptz, updated_at timestamptz not null default now()
);
create table if not exists public.sales_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  state text not null, period text not null check (period ~ '^\d{4}-\d{2}$'),
  amount_cents bigint not null check (amount_cents >= 0), txn_count int not null default 1 check (txn_count >= 0),
  source text default 'manual', created_at timestamptz not null default now()
);
create index if not exists sales_user_idx on public.sales_records(user_id, state, period);
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  state text not null, status text not null default 'planned' check (status in ('planned','in_progress','registered','closed')),
  permit_number text, filing_frequency text default 'quarterly' check (filing_frequency in ('monthly','quarterly','annually')),
  effective_date date, notes text, created_at timestamptz not null default now(), unique (user_id, state)
);
create table if not exists public.filings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  state text not null, period text not null, due_date date,
  gross_sales_cents bigint not null default 0, taxable_sales_cents bigint not null default 0, tax_due_cents bigint not null default 0,
  status text not null default 'draft' check (status in ('draft','filed')), filed_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.calculations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  state text not null, description text, base_cents bigint not null, rate numeric not null, tax_cents bigint not null, taxable boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('calculation','ai')), created_at timestamptz not null default now()
);
create index if not exists usage_user_idx on public.usage_events(user_id, created_at);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.sales_records enable row level security;
alter table public.registrations enable row level security;
alter table public.filings enable row level security;
alter table public.calculations enable row level security;
alter table public.usage_events enable row level security;

-- Users read/write only their own rows. Subscriptions are READ-ONLY for users (written by the verified Stripe webhook).
create policy "own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "read own subscription" on public.subscriptions for select using (auth.uid() = user_id);
create policy "own sales" on public.sales_records for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own registrations" on public.registrations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own filings" on public.filings for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own calculations" on public.calculations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "read own usage" on public.usage_events for select using (auth.uid() = user_id);
create policy "insert own usage" on public.usage_events for insert with check (auth.uid() = user_id);

-- Create profile + inactive subscription row automatically on sign-up.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, company) values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company') on conflict do nothing;
  insert into public.subscriptions (user_id) values (new.id) on conflict do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Contact form submissions (anyone may insert; nobody can read via the public API).
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(), name text not null, email text not null, company text, message text not null, created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
create policy "anyone can submit contact" on public.contact_messages for insert to anon, authenticated with check (char_length(message) between 5 and 5000);

-- Table privileges (needed on projects where default grants are disabled). RLS policies above still restrict rows.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.profiles, public.sales_records, public.registrations, public.filings, public.calculations to authenticated;
grant select on public.subscriptions to authenticated;
grant select, insert on public.usage_events to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant all on all tables in schema public to service_role;
