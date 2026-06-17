-- =============================================================
-- SaaS Starter Kit — Initial Schema
-- Target: Supabase project "Claude" (yzfpwyopwyfjayshxndi)
--
-- HOW TO RUN:
-- 1. Go to Supabase Dashboard → SQL Editor
-- 2. Paste this entire file and click Run
-- 3. Verify tables appear in Table Editor
-- =============================================================


-- -------------------------------------------------------
-- profiles
-- Auto-created when a new user signs up via a trigger
-- -------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  email        text not null,
  full_name    text,
  avatar_url   text,
  created_at   timestamptz default now() not null,
  updated_at   timestamptz default now() not null
);

alter table public.profiles enable row level security;

-- Users can only read and update their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);


-- -------------------------------------------------------
-- customers
-- Links a Supabase user to their Stripe customer ID
-- -------------------------------------------------------
create table if not exists public.customers (
  id                  uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id  text unique not null,
  created_at          timestamptz default now() not null
);

alter table public.customers enable row level security;

-- Only the user themselves (or server-side via service role) can read
create policy "Users can view own customer record"
  on public.customers for select
  using (auth.uid() = id);


-- -------------------------------------------------------
-- subscriptions
-- Synced from Stripe via webhook
-- -------------------------------------------------------
create table if not exists public.subscriptions (
  id                      text primary key,       -- Stripe subscription ID (sub_xxx)
  user_id                 uuid not null references auth.users(id) on delete cascade,
  stripe_subscription_id  text unique not null,
  stripe_price_id         text not null,
  status                  text not null,           -- active, canceled, past_due, etc.
  current_period_start    timestamptz not null,
  current_period_end      timestamptz not null,
  cancel_at_period_end    boolean default false,
  created_at              timestamptz default now() not null,
  updated_at              timestamptz default now() not null
);

alter table public.subscriptions enable row level security;

create policy "Users can view own subscriptions"
  on public.subscriptions for select
  using (auth.uid() = user_id);


-- -------------------------------------------------------
-- Trigger: auto-create profile on new user signup
-- -------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

-- Drop and recreate so re-running this file is safe
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
