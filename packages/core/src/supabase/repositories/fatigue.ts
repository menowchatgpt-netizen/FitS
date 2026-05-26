import { getSupabase } from '../client';
import type { MuscleFatigue } from '../../types';

export async function snapshot(userId: string): Promise<MuscleFatigue[]> {
  const sb = getSupabase();
  const { data, error } = await sb
    .from('fatigue_tracking')
    .select('*')
    .eq('user_id', userId);
  if (error) throw error;
  return (data ?? []) as MuscleFatigue[];
}

export async function upsertMany(rows: MuscleFatigue[]): Promise<void> {
  if (rows.length === 0) return;
  const sb = getSupabase();
  const { error } = await sb
    .from('fatigue_tracking')
    .upsert(rows, { onConflict: 'user_id,muscle' });
  if (error) throw error;
}
