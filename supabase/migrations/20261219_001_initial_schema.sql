-- Lernkompass (SpoonFedStudy · Wissenschaftlich geprüft)
-- Initiales Supabase-Schema mit strikter Row Level Security (RLS)
-- Idempotent ausführbar über Supabase MCP oder SQL-Editor

create extension if not exists "pgcrypto";

-- Hilfsfunktion für automatisches updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Profile
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  chronotype text not null default 'normal' check (chronotype in ('frueh', 'normal', 'spaet')),
  birth_year integer not null default 1995 check (birth_year between 1920 and 2020),
  theme text not null default 'system' check (theme in ('system', 'light', 'dark')),
  updated_at timestamptz not null default now()
);

-- 2. Atomarer Offline-First-Snapshot (vollständiger AppState für konfliktfreien Sync)
create table if not exists public.user_snapshots (
  user_id uuid primary key references auth.users (id) on delete cascade,
  schema_version integer not null default 1,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Normalisierte Auswertungstabellen (optional / spiegelnd)
create table if not exists public.supergoals (
  id text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default '',
  milestone_7d text not null default '',
  deadline_date date,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.study_sessions (
  id text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  mode text not null check (mode in ('focus', 'nap', 'hypnagogic', 'urge', 'workout', 'plank')),
  duration_seconds integer not null check (duration_seconds >= 0),
  note text,
  completed_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.habit_logs (
  id text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  habit_id text not null,
  habit_name text not null,
  log_date date not null,
  completed boolean not null default true,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.knowledge_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  module_id text not null,
  is_read boolean not null default false,
  is_bookmarked boolean not null default false,
  note text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, module_id)
);

-- Trigger für updated_at (idempotent)
drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists trg_user_snapshots_updated_at on public.user_snapshots;
create trigger trg_user_snapshots_updated_at
  before update on public.user_snapshots
  for each row execute function public.set_updated_at();

drop trigger if exists trg_supergoals_updated_at on public.supergoals;
create trigger trg_supergoals_updated_at
  before update on public.supergoals
  for each row execute function public.set_updated_at();

drop trigger if exists trg_knowledge_progress_updated_at on public.knowledge_progress;
create trigger trg_knowledge_progress_updated_at
  before update on public.knowledge_progress
  for each row execute function public.set_updated_at();

-- Automatisches Profil bei neuer Registrierung
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security auf ALLEN Tabellen aktivieren
alter table public.profiles enable row level security;
alter table public.user_snapshots enable row level security;
alter table public.supergoals enable row level security;
alter table public.study_sessions enable row level security;
alter table public.habit_logs enable row level security;
alter table public.knowledge_progress enable row level security;

-- Policies: profiles
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "profiles_delete_own" on public.profiles;
create policy "profiles_delete_own" on public.profiles for delete using (auth.uid() = id);

-- Policies: user_snapshots
drop policy if exists "snapshots_select_own" on public.user_snapshots;
create policy "snapshots_select_own" on public.user_snapshots for select using (auth.uid() = user_id);
drop policy if exists "snapshots_insert_own" on public.user_snapshots;
create policy "snapshots_insert_own" on public.user_snapshots for insert with check (auth.uid() = user_id);
drop policy if exists "snapshots_update_own" on public.user_snapshots;
create policy "snapshots_update_own" on public.user_snapshots for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "snapshots_delete_own" on public.user_snapshots;
create policy "snapshots_delete_own" on public.user_snapshots for delete using (auth.uid() = user_id);

-- Policies: supergoals
drop policy if exists "supergoals_select_own" on public.supergoals;
create policy "supergoals_select_own" on public.supergoals for select using (auth.uid() = user_id);
drop policy if exists "supergoals_insert_own" on public.supergoals;
create policy "supergoals_insert_own" on public.supergoals for insert with check (auth.uid() = user_id);
drop policy if exists "supergoals_update_own" on public.supergoals;
create policy "supergoals_update_own" on public.supergoals for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "supergoals_delete_own" on public.supergoals;
create policy "supergoals_delete_own" on public.supergoals for delete using (auth.uid() = user_id);

-- Policies: study_sessions
drop policy if exists "study_sessions_select_own" on public.study_sessions;
create policy "study_sessions_select_own" on public.study_sessions for select using (auth.uid() = user_id);
drop policy if exists "study_sessions_insert_own" on public.study_sessions;
create policy "study_sessions_insert_own" on public.study_sessions for insert with check (auth.uid() = user_id);
drop policy if exists "study_sessions_update_own" on public.study_sessions;
create policy "study_sessions_update_own" on public.study_sessions for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "study_sessions_delete_own" on public.study_sessions;
create policy "study_sessions_delete_own" on public.study_sessions for delete using (auth.uid() = user_id);

-- Policies: habit_logs
drop policy if exists "habit_logs_select_own" on public.habit_logs;
create policy "habit_logs_select_own" on public.habit_logs for select using (auth.uid() = user_id);
drop policy if exists "habit_logs_insert_own" on public.habit_logs;
create policy "habit_logs_insert_own" on public.habit_logs for insert with check (auth.uid() = user_id);
drop policy if exists "habit_logs_update_own" on public.habit_logs;
create policy "habit_logs_update_own" on public.habit_logs for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "habit_logs_delete_own" on public.habit_logs;
create policy "habit_logs_delete_own" on public.habit_logs for delete using (auth.uid() = user_id);

-- Policies: knowledge_progress
drop policy if exists "knowledge_progress_select_own" on public.knowledge_progress;
create policy "knowledge_progress_select_own" on public.knowledge_progress for select using (auth.uid() = user_id);
drop policy if exists "knowledge_progress_insert_own" on public.knowledge_progress;
create policy "knowledge_progress_insert_own" on public.knowledge_progress for insert with check (auth.uid() = user_id);
drop policy if exists "knowledge_progress_update_own" on public.knowledge_progress;
create policy "knowledge_progress_update_own" on public.knowledge_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "knowledge_progress_delete_own" on public.knowledge_progress;
create policy "knowledge_progress_delete_own" on public.knowledge_progress for delete using (auth.uid() = user_id);

-- Indizes für schnelle Abfragen
create index if not exists idx_study_sessions_user_completed on public.study_sessions (user_id, completed_at desc);
create index if not exists idx_habit_logs_user_date on public.habit_logs (user_id, log_date desc);
create index if not exists idx_knowledge_progress_user on public.knowledge_progress (user_id);
