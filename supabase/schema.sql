-- ============================================================
-- Skillback — Supabase Schema
-- Run this in your Supabase SQL editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "pgcrypto";

-- -----------------------------------------------
-- PROFILES (extends auth.users)
-- -----------------------------------------------
create table if not exists public.profiles (
  id              uuid references auth.users on delete cascade primary key,
  username        text unique,
  full_name       text,
  avatar_url      text,
  bio             text,
  city            text,
  timezone        text default 'UTC+5',
  telegram_username text,
  telegram_verified boolean default false,
  credits         integer default 0,
  rating          numeric(3,2) default 0,
  lessons_taught  integer default 0,
  lessons_taken   integer default 0,
  created_at      timestamptz default now()
);

-- RLS
alter table public.profiles enable row level security;
create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- -----------------------------------------------
-- SKILLS
-- -----------------------------------------------
create table if not exists public.skills (
  id          uuid default gen_random_uuid() primary key,
  user_id     uuid references public.profiles(id) on delete cascade not null,
  title       text not null,
  description text,
  category    text,
  level       text check (level in ('beginner', 'intermediate', 'advanced')),
  is_offering boolean default true,  -- true = teaching, false = wanting to learn
  tags        text[] default '{}',
  created_at  timestamptz default now()
);

alter table public.skills enable row level security;
create policy "Skills viewable by all" on public.skills for select using (true);
create policy "Users manage own skills" on public.skills for all using (auth.uid() = user_id);

-- -----------------------------------------------
-- EXCHANGES (skill swap requests)
-- -----------------------------------------------
create table if not exists public.exchanges (
  id           uuid default gen_random_uuid() primary key,
  requester_id uuid references public.profiles(id) not null,
  provider_id  uuid references public.profiles(id) not null,
  skill_id     uuid references public.skills(id),
  status       text check (status in ('pending','accepted','completed','cancelled')) default 'pending',
  message      text,
  scheduled_at timestamptz,
  completed_at timestamptz,
  credits_used integer default 1,
  created_at   timestamptz default now()
);

alter table public.exchanges enable row level security;
create policy "Users see their own exchanges" on public.exchanges for select using (
  auth.uid() = requester_id or auth.uid() = provider_id
);
create policy "Users create exchanges" on public.exchanges for insert with check (auth.uid() = requester_id);
create policy "Provider can update status" on public.exchanges for update using (
  auth.uid() = provider_id or auth.uid() = requester_id
);

-- -----------------------------------------------
-- GROUP SESSIONS
-- -----------------------------------------------
create table if not exists public.group_sessions (
  id          uuid default gen_random_uuid() primary key,
  host_id     uuid references public.profiles(id) not null,
  title       text not null,
  description text,
  category    text,
  scheduled_at timestamptz not null,
  duration_min integer default 60,
  max_seats    integer default 10,
  cost_credits integer default 1,
  status       text check (status in ('upcoming','live','completed','cancelled')) default 'upcoming',
  created_at   timestamptz default now()
);

alter table public.group_sessions enable row level security;
create policy "Sessions viewable by all" on public.group_sessions for select using (true);
create policy "Host manages sessions" on public.group_sessions for all using (auth.uid() = host_id);

-- -----------------------------------------------
-- SESSION ENROLLMENTS
-- -----------------------------------------------
create table if not exists public.session_enrollments (
  id         uuid default gen_random_uuid() primary key,
  session_id uuid references public.group_sessions(id) on delete cascade not null,
  user_id    uuid references public.profiles(id) not null,
  joined_at  timestamptz default now(),
  unique(session_id, user_id)
);

alter table public.session_enrollments enable row level security;
create policy "Users see own enrollments" on public.session_enrollments for select using (auth.uid() = user_id);
create policy "Users enroll" on public.session_enrollments for insert with check (auth.uid() = user_id);

-- -----------------------------------------------
-- REVIEWS
-- -----------------------------------------------
create table if not exists public.reviews (
  id          uuid default gen_random_uuid() primary key,
  exchange_id uuid references public.exchanges(id),
  reviewer_id uuid references public.profiles(id) not null,
  reviewee_id uuid references public.profiles(id) not null,
  rating      integer check (rating between 1 and 5) not null,
  good_text   text,
  improve_text text,
  created_at  timestamptz default now()
);

alter table public.reviews enable row level security;
create policy "Reviews viewable by all" on public.reviews for select using (true);
create policy "Users submit reviews" on public.reviews for insert with check (auth.uid() = reviewer_id);

-- -----------------------------------------------
-- TELEGRAM VERIFICATIONS
-- -----------------------------------------------
create table if not exists public.telegram_verifications (
  id                uuid default gen_random_uuid() primary key,
  user_id           uuid references public.profiles(id) on delete cascade not null,
  verification_code text unique not null,
  expires_at        timestamptz not null,
  verified_at       timestamptz,
  created_at        timestamptz default now()
);

alter table public.telegram_verifications enable row level security;
create policy "Users see own verifications" on public.telegram_verifications for select using (auth.uid() = user_id);
create policy "Users create verifications" on public.telegram_verifications for insert with check (auth.uid() = user_id);

-- -----------------------------------------------
-- MESSAGES
-- -----------------------------------------------
create table if not exists public.messages (
  id          uuid default gen_random_uuid() primary key,
  sender_id   uuid references public.profiles(id) not null,
  receiver_id uuid references public.profiles(id) not null,
  exchange_id uuid references public.exchanges(id),
  content     text not null,
  read_at     timestamptz,
  created_at  timestamptz default now()
);

alter table public.messages enable row level security;
create policy "Users see own messages" on public.messages for select using (
  auth.uid() = sender_id or auth.uid() = receiver_id
);
create policy "Users send messages" on public.messages for insert with check (auth.uid() = sender_id);

-- -----------------------------------------------
-- REALTIME
-- -----------------------------------------------
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.exchanges;

-- -----------------------------------------------
-- PERMISSIONS / GRANTS (Required for Supabase Client & PostgREST)
-- -----------------------------------------------
grant usage on schema public to anon, authenticated;
grant all on all tables in schema public to anon, authenticated;
grant all on all sequences in schema public to anon, authenticated;
grant all on all routines in schema public to anon, authenticated;
