# FitS — AI Fitness Ecosystem

> Ultra-premium, multi-platform AI personal trainer with adaptive coaching intelligence.

A production-grade monorepo housing the **mobile app (Expo)**, **web/PWA (Vite + React)**, and **shared core engine** that powers FitS — an AI fitness ecosystem designed to feel like a fusion of Fitbod, Freeletics, and Apple Fitness+, with luxury-minimalist UI and a futuristic dark theme.

---

## Architecture at a glance

```
FitS/
├── apps/
│   ├── mobile/        React Native (Expo SDK 51) — iOS / Android
│   └── web/           Vite + React 18 + PWA — desktop / mobile web
├── packages/
│   ├── core/          Shared TS: types, Supabase, AI engine, fitness intelligence, stores, i18n
│   └── ui/            Shared design tokens + theme system (dark + premium light)
├── supabase/
│   └── migrations/    Full SQL schema with RLS, indexes, triggers
└── docs/              Architecture, deployment, AI prompts, DB reference
```

The system shares **every line of business logic** (auth, AI, workout generation, fatigue tracking, progression, i18n, Supabase queries) through `@fits/core`. Platforms only own rendering.

## Core systems

| System | Location | Description |
|--------|----------|-------------|
| AI Coach | `packages/core/src/ai` | Gemini-backed coach with structured prompts, never hallucinates exercises |
| Fitness Engine | `packages/core/src/engine` | Fatigue tracking, progressive overload, smart split generation, safety rules |
| Exercise DB | `packages/core/src/exercises` | ExerciseDB integration as single source of truth |
| Supabase | `packages/core/src/supabase` | Typed client + repositories with RLS-aware queries |
| Theme | `packages/ui/src/theme` | Cinematic dark + luxury light, shared tokens |
| i18n | `packages/core/src/i18n` | EN + RU, instant switching, persistent |

## Quickstart

```bash
# 1. Install
pnpm install

# 2. Configure environment (copy .env.example in each app)
cp apps/mobile/.env.example apps/mobile/.env
cp apps/web/.env.example apps/web/.env

# 3. Apply Supabase migrations
supabase db push   # or paste supabase/migrations/0001_initial_schema.sql in the dashboard

# 4. Run
pnpm dev:web       # http://localhost:5173
pnpm dev:mobile    # Expo dev server
```

See [`docs/deployment.md`](./docs/deployment.md) for full deployment instructions.

## Required services

- **Supabase** — Postgres + Auth (Google OAuth + email)
- **Gemini API** — free-tier AI engine (https://ai.google.dev)
- **ExerciseDB** — RapidAPI (https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb)

## Documentation

- [`docs/architecture.md`](./docs/architecture.md) — System design and data flow
- [`docs/database.md`](./docs/database.md) — Schema reference
- [`docs/ai-prompts.md`](./docs/ai-prompts.md) — Coach prompts and behavior contracts
- [`docs/deployment.md`](./docs/deployment.md) — Deploy mobile + web + PWA

## License

Proprietary — all rights reserved.
