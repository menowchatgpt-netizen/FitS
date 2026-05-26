import { getSupabase } from '../client';
import type { ProgressionLog } from '../../types';

export async function forExercise(
  userId: string,
  exerciseId: string,
  limit = 30
): Promise<ProgressionLog[]> {
  const sb = getSupabase();
  const { data, error } = await sb
    .from('progression_logs')
    .select('*')
    .eq('user_id', userId)
    .eq('exercise_id', exerciseId)
    .order('recorded_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as ProgressionLog[];
}

export async function record(log: ProgressionLog): Promise<void> {
  const sb = getSupabase();
  const { error } = await sb.from('progression_logs').insert(log);
  if (error) throw error;
}
