-- =====================================================================
-- FitS — Initial schema
-- =====================================================================
-- Tables, RLS, indexes and triggers for the FitS ecosystem.
-- Apply via: `supabase db push` or paste into the SQL editor.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  avatar_url text,
  locale text not null default 'en' check (locale in ('en', 'ru')),
  theme text not null default 'dark' check (theme in ('dark', 'light', 'system')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create a profile row when a user signs up.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------
-- onboarding_answers
-- ---------------------------------------------------------------------
create table if not exists public.onboarding_answers (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  gender text not null,
  age int not null check (age between 10 and 120),
  height_cm numeric(5,2) not null,
  weight_kg numeric(5,2) not null,
  goal text not null,
  experience text not null,
  injuries text[] not null default '{}',
  equipment text[] not null default '{}',
  location text not null,
  weekly_days int not null check (weekly_days between 1 and 7),
  style text not null,
  disliked_exercises text[] not null default '{}',
  dietary text not null default 'no_preference',
  completed_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- workout_history (planned + active workouts)
-- ---------------------------------------------------------------------
create table if not exists public.workout_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  split_type text not null,
  scheduled_for timestamptz not null,
  duration_minutes int not null default 45,
  exercises jsonb not null default '[]'::jsonb,
  warmup jsonb not null default '[]'::jsonb,
  cooldown jsonb not null default '[]'::jsonb,
  ai_generated boolean not null default true,
  generation_seed text,
  created_at timestamptz not null default now()
);
create index if not exists workout_history_user_scheduled_idx
  on public.workout_history(user_id, scheduled_for desc);

-- ---------------------------------------------------------------------
-- completed_workouts
-- ---------------------------------------------------------------------
create table if not exists public.completed_workouts (
  id uuid primary key default gen_random_uuid(),
  workout_id uuid references public.workout_history(id) on delete set null,
  user_id uuid not null references public.profiles(id) on delete cascade,
  started_at timestamptz not null,
  finished_at timestamptz not null,
  total_volume_kg numeric(10,2) not null default 0,
  perceived_difficulty int not null check (perceived_difficulty between 1 and 10),
  felt_good boolean not null default true,
  notes text,
  exercises jsonb not null default '[]'::jsonb
);
create index if not exists completed_workouts_user_finished_idx
  on public.completed_workouts(user_id, finished_at desc);

-- ---------------------------------------------------------------------
-- ai_chat_history
-- ---------------------------------------------------------------------
create table if not exists public.ai_chat_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('system', 'user', 'assistant')),
  content text not null,
  attachment jsonb,
  created_at timestamptz not null default now()
);
create index if not exists ai_chat_history_user_idx
  on public.ai_chat_history(user_id, created_at desc);

-- ---------------------------------------------------------------------
-- user_goals
-- ---------------------------------------------------------------------
create table if not exists public.user_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  goal_type text not null,
  target_value numeric,
  target_unit text,
  due_date date,
  achieved boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists user_goals_user_idx on public.user_goals(user_id);

-- ---------------------------------------------------------------------
-- exercise_favorites
-- ---------------------------------------------------------------------
create table if not exists public.exercise_favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  exercise_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, exercise_id)
);

-- ---------------------------------------------------------------------
-- body_progress
-- ---------------------------------------------------------------------
create table if not exists public.body_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  recorded_at timestamptz not null default now(),
  weight_kg numeric(5,2),
  body_fat_pct numeric(4,2),
  chest_cm numeric(5,2),
  waist_cm numeric(5,2),
  hips_cm numeric(5,2),
  arm_cm numeric(5,2),
  thigh_cm numeric(5,2),
  notes text
);
create index if not exists body_progress_user_idx
  on public.body_progress(user_id, recorded_at desc);

-- ---------------------------------------------------------------------
-- subscriptions
-- ---------------------------------------------------------------------
create table if not exists public.subscriptions (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'plus', 'elite')),
  status text not null default 'active',
  current_period_end timestamptz,
  provider text,
  external_id text,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- recovery_tracking (high-level summary; per-muscle in fatigue_tracking)
-- ---------------------------------------------------------------------
create table if not exists public.recovery_tracking (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  hrv_ms numeric,
  sleep_hours numeric(4,2),
  rest_score int check (rest_score between 0 and 100),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- notifications
-- ---------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text,
  kind text not null,
  read boolean not null default false,
  scheduled_for timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx
  on public.notifications(user_id, created_at desc);

-- ---------------------------------------------------------------------
-- settings
-- ---------------------------------------------------------------------
create table if not exists public.settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  push_enabled boolean not null default true,
  reminder_time time,
  ai_tone text not null default 'balanced' check (ai_tone in ('calm', 'balanced', 'intense')),
  units text not null default 'metric' check (units in ('metric', 'imperial')),
  privacy_share_progress boolean not null default false,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- device_sync (heartbeat / cross-device awareness)
-- ---------------------------------------------------------------------
create table if not exists public.device_sync (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  device_id text not null,
  platform text not null,
  last_seen_at timestamptz not null default now(),
  unique (user_id, device_id)
);

-- ---------------------------------------------------------------------
-- fatigue_tracking
-- ---------------------------------------------------------------------
create table if not exists public.fatigue_tracking (
  user_id uuid not null references public.profiles(id) on delete cascade,
  muscle text not null,
  fatigue numeric(5,2) not null default 0 check (fatigue between 0 and 100),
  last_trained_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, muscle)
);

-- ---------------------------------------------------------------------
-- progression_logs
-- ---------------------------------------------------------------------
create table if not exists public.progression_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  exercise_id text not null,
  recorded_at timestamptz not null default now(),
  best_set_weight_kg numeric(6,2),
  best_set_reps int not null,
  est_one_rep_max_kg numeric(6,2),
  total_volume_kg numeric(10,2) not null default 0
);
create index if not exists progression_logs_user_exercise_idx
  on public.progression_logs(user_id, exercise_id, recorded_at desc);

-- =====================================================================
-- updated_at trigger
-- =====================================================================
create or replace function public.touch_updated_at()
returns trigger as $$
begin
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

do $$
declare t text;
begin
  for t in
    select unnest(array[
      'profiles','subscriptions','recovery_tracking','settings','fatigue_tracking'
    ])
  loop
    execute format(
      'drop trigger if exists touch_%1$s on public.%1$s;
       create trigger touch_%1$s before update on public.%1$s
       for each row execute function public.touch_updated_at();',
      t
    );
  end loop;
end$$;

-- =====================================================================
-- Row-level security
-- =====================================================================
alter table public.profiles            enable row level security;
alter table public.onboarding_answers  enable row level security;
alter table public.workout_history     enable row level security;
alter table public.completed_workouts  enable row level security;
alter table public.ai_chat_history     enable row level security;
alter table public.user_goals          enable row level security;
alter table public.exercise_favorites  enable row level security;
alter table public.body_progress       enable row level security;
alter table public.subscriptions       enable row level security;
alter table public.recovery_tracking   enable row level security;
alter table public.notifications       enable row level security;
alter table public.settings            enable row level security;
alter table public.device_sync         enable row level security;
alter table public.fatigue_tracking    enable row level security;
alter table public.progression_logs    enable row level security;

-- Generic helper: an "owner-only" policy named uniformly.
do $$
declare t text;
declare userCol text;
begin
  for t, userCol in
    select tbl, col from (values
      ('profiles', 'id'),
      ('onboarding_answers', 'user_id'),
      ('workout_history', 'user_id'),
      ('completed_workouts', 'user_id'),
      ('ai_chat_history', 'user_id'),
      ('user_goals', 'user_id'),
      ('exercise_favorites', 'user_id'),
      ('body_progress', 'user_id'),
      ('subscriptions', 'user_id'),
      ('recovery_tracking', 'user_id'),
      ('notifications', 'user_id'),
      ('settings', 'user_id'),
      ('device_sync', 'user_id'),
      ('fatigue_tracking', 'user_id'),
      ('progression_logs', 'user_id')
    ) as v(tbl, col)
  loop
    execute format('drop policy if exists %1$s_owner_select on public.%1$s;', t);
    execute format(
      'create policy %1$s_owner_select on public.%1$s
         for select using (auth.uid() = %2$s);',
      t, userCol
    );
    execute format('drop policy if exists %1$s_owner_modify on public.%1$s;', t);
    execute format(
      'create policy %1$s_owner_modify on public.%1$s
         for all using (auth.uid() = %2$s) with check (auth.uid() = %2$s);',
      t, userCol
    );
  end loop;
end$$;
