import { getSupabase } from '../client';
import type { UserProfile } from '../../types';

export async function getCurrent(): Promise<UserProfile | null> {
  const sb = getSupabase();
  const { data: auth } = await sb.auth.getUser();
  if (!auth.user) return null;
  const { data, error } = await sb
    .from('profiles')
    .select('*')
    .eq('id', auth.user.id)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return (data as UserProfile) ?? null;
}

export async function upsert(profile: Partial<UserProfile> & { id: string }): Promise<void> {
  const sb = getSupabase();
  const { error } = await sb.from('profiles').upsert(profile, { onConflict: 'id' });
  if (error) throw error;
}
