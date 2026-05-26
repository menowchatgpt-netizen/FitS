/**
 * Cross-platform environment configuration.
 *
 * Mobile (Expo): values come from `expo-constants` extra → wired via the host app.
 * Web (Vite): values come from `import.meta.env`.
 *
 * Each app calls `configureFitsEnv` once at startup with the resolved values.
 */
export interface FitsEnv {
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  GEMINI_API_KEY: string;
  EXERCISEDB_API_KEY: string;
  EXERCISEDB_HOST: string;
  PLATFORM: 'mobile' | 'web';
}

let _env: FitsEnv | null = null;

export function configureFitsEnv(env: FitsEnv): void {
  _env = env;
}

export function getFitsEnv(): FitsEnv {
  if (!_env) {
    throw new Error(
      '[@fits/core] Environment not configured. Call configureFitsEnv() at app startup.'
    );
  }
  return _env;
}
