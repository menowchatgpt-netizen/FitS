# FitS — Deployment

## Prerequisites

| Service | Why | Get it |
|---------|-----|--------|
| Supabase | Postgres + Auth | https://supabase.com |
| Google Cloud | Gemini API key | https://ai.google.dev |
| RapidAPI | ExerciseDB | https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb |
| Vercel / Netlify / Cloudflare Pages | Web/PWA hosting | any |
| Expo + EAS | Mobile builds | https://expo.dev |

## 1. Supabase

```bash
# Apply schema
supabase link --project-ref <ref>
supabase db push
```

Or paste `supabase/migrations/0001_initial_schema.sql` into Project → SQL Editor.

In **Authentication → Providers**:
- Enable Email
- Enable Google. Add redirect URLs:
  - Web: `https://<your-domain>/`
  - Mobile: `fits://auth-callback`

## 2. Web / PWA

```bash
cp apps/web/.env.example apps/web/.env
# Fill VITE_* values
pnpm install
pnpm build:web
```

Output is in `apps/web/dist`. Deploy that directory to any static host.

**Vercel example:**

```bash
vercel --prod --cwd apps/web
```

Configure framework preset: **Vite**. Build command: `pnpm build`. Output dir: `dist`.

The PWA installs automatically on:
- iOS: Safari → Share → Add to Home Screen
- Android: Chrome → Add to Home Screen
- Desktop: Chrome / Edge install prompt in the address bar

## 3. Mobile (Expo)

```bash
cp apps/mobile/.env.example apps/mobile/.env
# Fill values
pnpm install
pnpm dev:mobile  # local Expo dev server
```

Production builds with **EAS**:

```bash
npm install -g eas-cli
eas login
cd apps/mobile
eas build --platform ios
eas build --platform android
```

The `extra` block in `app.json` reads from environment variables at build time. For multi-env, create `eas.json` profiles (development / preview / production) and pass `--profile`.

## 4. Push notifications

- Mobile: Expo Push (`expo-notifications`) — wired in M2
- Web: Push API + service worker — wired in M2
- Stored in `notifications` table with delivery status

## 5. Monitoring

Recommended:
- Sentry for crash reporting (mobile + web)
- Supabase logs for auth / RLS issues
- Plausible / PostHog for product analytics

## 6. Continuous deployment

A typical pipeline:

```
push to main
   ├─ web   → Vercel (auto)
   └─ mobile → EAS update (`eas update --channel production`) for OTA JS
```

For native binary changes, run `eas build` and submit via `eas submit`.
