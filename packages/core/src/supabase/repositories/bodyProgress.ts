import { getSupabase } from '../client';
import type { BodyMeasurement } from '../../types';

export async function history(userId: string, limit = 90): Promise<BodyMeasurement[]> {
  const sb = getSupabase();
  const { data, error } = await sb
    .from('body_progress')
    .select('*')
    .eq('user_id', userId)
    .order('recorded_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as BodyMeasurement[];
}

export async function record(measurement: BodyMeasurement): Promise<void> {
  const sb = getSupabase();
  const { error } = await sb.from('body_progress').insert(measurement);
  if (error) throw error;
}
