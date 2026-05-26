# FitS — Architecture

## Top-level layout

```
                 ┌──────────────┐    ┌──────────────┐
                 │ Mobile (RN)  │    │  Web / PWA   │
                 │  Expo SDK 51 │    │ Vite + React │
                 └──────┬───────┘    └──────┬───────┘
                        │                   │
                        └─────────┬─────────┘
                                  │
                          ┌───────▼────────┐
                          │   @fits/core   │   types · stores · AI · engine · supabase · i18n
                          └───────┬────────┘
                                  │
            ┌─────────────────────┼─────────────────────┐
            │                     │                     │
       ┌────▼─────┐         ┌─────▼────┐         ┌──────▼──────┐
       │ Supabase │         │  Gemini  │         │ ExerciseDB  │
       │ Postgres │         │   1.5    │         │ (RapidAPI)  │
       └──────────┘         └──────────┘         └─────────────┘
```

The two apps are pure rendering layers. Every business decision (auth, data, AI prompts, fitness logic) lives in `@fits/core` so behavior is identical across platforms.

## Module map

| Layer | Path | Responsibility |
|------|------|----------------|
| Types | `packages/core/src/types` | Domain contracts (User, Workout, Exercise, AI) |
| Data | `packages/core/src/supabase` | Singleton client + per-table repositories |
| AI | `packages/core/src/ai` | Gemini REST client + system prompts + coach orchestrator |
| Engine | `packages/core/src/engine` | Fatigue, progression, workout generator, safety, feedback loop |
| Catalogue | `packages/core/src/exercises` | ExerciseDB client + filters (equipment / muscle / injury) |
| State | `packages/core/src/store` | Zustand stores (auth, user, chat, workout, theme, locale) |
| i18n | `packages/core/src/i18n` | EN + RU dictionaries, type-safe `t()` |
| Theme | `packages/ui/src/theme` | Cinematic dark + premium light tokens |

## Data flow — "ask the coach for tomorrow's plan"

```
ChatScreen.send()
   │
   ▼
useChatStore.send()
   │  ── append user msg → ai_chat_history
   │  ── pull CoachContext (profile + fatigue + history + allowed exercise ids)
   ▼
askCoach()              packages/core/src/ai/coach.ts
   │  ── buildCoachSystemPrompt() + buildCoachUserPrompt()
   │  ── GeminiClient.generate()
   │  ── parse fenced ```json``` workout draft (if any)
   │  ── validate exercise_ids against allow-list  ←  anti-hallucination
   ▼
returns { text, attachment }
   │
   ▼
useChatStore appends assistant msg → ai_chat_history
```

## Anti-hallucination contract

The system prompt instructs Gemini that exercise IDs MUST come from a provided allow-list. After the response is returned, `askCoach` re-validates every ID — invalid drafts are silently dropped and only the prose remains. ExerciseDB is the single source of truth.

## Fatigue & adaptive coaching

After every completed workout, `FatigueEngine.applyWorkout` decays existing fatigue exponentially (36-h half-life) and adds new load (volume × intensity). The next time the user opens the app, the home screen and AI prompt both read the same fatigue snapshot — the coach simply will not program any muscle above 70% fatigue.

## Cross-device sync

Supabase row-level security ensures `auth.uid() = user_id` for every read/write. Sessions persist to AsyncStorage on mobile, IndexedDB on web. Realtime channels (added in M2) push live updates between a user's devices.

## PWA strategy

- `manifest.webmanifest` — installable on iOS, Android, desktop
- Service worker (Workbox via vite-plugin-pwa)
  - Supabase: NetworkFirst, 6 s timeout
  - ExerciseDB: CacheFirst, 30-day TTL (catalogue is stable)
  - Gemini: NetworkOnly (always fresh)
- Offline-first reads from cache; mutations queue and replay on reconnect (M2)

## Build matrix

| Target | Tool | Command |
|--------|------|---------|
| Mobile dev | Expo | `pnpm dev:mobile` |
| Web dev | Vite | `pnpm dev:web` |
| Web prod | Vite | `pnpm build:web` |
| Mobile binary | EAS | `eas build` (see `docs/deployment.md`) |
