import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getFitsEnv } from '../utils/env';

let client: SupabaseClient | null = null;

/**
 * Lazy singleton — first call resolves the env and creates the client.
 * Subsequent callers (mobile/web/PWA) all share the same authenticated session.
 */
export function getSupabase(): SupabaseClient {
  if (client) return client;
  const env = getFitsEnv();
  client = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: env.PLATFORM === 'web',
    },
    global: {
      headers: { 'x-fits-platform': env.PLATFORM },
    },
  });
  return client;
}

/** For tests / sign-out flows that fully invalidate the client. */
export function resetSupabase(): void {
  client = null;
}
