/**
 * @fits/core — Shared business logic for the FitS ecosystem.
 *
 * Every platform (mobile, web, PWA) consumes the same:
 *   - Domain types
 *   - Supabase data layer
 *   - AI coach (Gemini)
 *   - Fitness intelligence engine (fatigue, progression, generation, safety)
 *   - State stores (Zustand)
 *   - i18n
 */
export * from './types';
export * from './supabase';
export * from './ai';
export * from './exercises';
export * from './engine';
export * from './store';
export * from './i18n';
export * from './utils/env';
