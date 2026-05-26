# FitS — Database Reference

All tables live in `public.*` and inherit row-level security. Every authenticated user can only read or modify rows where `auth.uid() = user_id` (or `id` for `profiles`).

## Tables

| Table | Purpose | Owner column |
|-------|---------|--------------|
| `profiles` | Per-user identity, locale, theme | `id` |
| `onboarding_answers` | One-shot 12-question intake | `user_id` |
| `workout_history` | Planned + active workouts | `user_id` |
| `completed_workouts` | Finished sessions with actual sets | `user_id` |
| `ai_chat_history` | Persistent AI conversation memory | `user_id` |
| `user_goals` | User-set targets (weight, strength, …) | `user_id` |
| `exercise_favorites` | Saved exercises for quick access | `user_id` |
| `body_progress` | Body measurements + photos | `user_id` |
| `subscriptions` | Plan tier (free / plus / elite) | `user_id` |
| `recovery_tracking` | HRV, sleep, rest score | `user_id` |
| `notifications` | Cross-device notification log | `user_id` |
| `settings` | Push, units, AI tone | `user_id` |
| `device_sync` | Per-device heartbeat | `user_id` |
| `fatigue_tracking` | Per-muscle fatigue 0..100 | `user_id` |
| `progression_logs` | Per-exercise PR history | `user_id` |

## Indexes

| Table | Index |
|-------|-------|
| `workout_history` | `(user_id, scheduled_for desc)` |
| `completed_workouts` | `(user_id, finished_at desc)` |
| `ai_chat_history` | `(user_id, created_at desc)` |
| `body_progress` | `(user_id, recorded_at desc)` |
| `notifications` | `(user_id, created_at desc)` |
| `progression_logs` | `(user_id, exercise_id, recorded_at desc)` |

## Triggers

| Trigger | Effect |
|---------|--------|
| `on_auth_user_created` (auth.users → profiles) | Auto-creates a `profiles` row when a user signs up |
| `touch_<table>` | Bumps `updated_at = now()` on every UPDATE |

## JSONB columns

To minimize round-trips, ephemeral data is stored as JSONB:

- `workout_history.exercises | warmup | cooldown` — array of `WorkoutExercise`
- `completed_workouts.exercises` — actual completed sets
- `ai_chat_history.attachment` — structured payload (workout draft, swap, etc.)

Indexes can be added on JSONB paths in M2 (`gin (exercises jsonb_path_ops)`) if querying becomes a hotspot.

## Migrations

`supabase/migrations/0001_initial_schema.sql` is idempotent — safe to re-run. New migrations should be additive (`ALTER`/`CREATE`), never destructive without a separate review.
