# Supabase

## Apply the schema

**Option A — Supabase CLI:**

```bash
supabase link --project-ref <your-ref>
supabase db push
```

**Option B — Dashboard:**

1. Open Project → SQL Editor
2. Paste the contents of `migrations/0001_initial_schema.sql`
3. Run

## Auth providers

Enable in Authentication → Providers:

- **Email/password** — on
- **Google OAuth** — on
  - For mobile, set the redirect URL to `fits://auth-callback`
  - For web, set the redirect URL to your domain (`https://your-domain.com/auth/callback`)

## Storage

Optional: create a public bucket `avatars` and a private bucket `body-progress` for progress photos.

## Notes

- All tables enforce row-level security; users can only read or modify their own rows.
- `profiles` is auto-created via trigger on signup.
- Per-muscle fatigue lives in `fatigue_tracking` and is updated by the engine after every completed workout.
