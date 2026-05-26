import { getSupabase } from '../client';
import type { Workout, CompletedWorkout } from '../../types';

export async function listUpcoming(userId: string, limit = 10): Promise<Workout[]> {
  const sb = getSupabase();
  const { data, error } = await sb
    .from('workout_history')
    .select('*')
    .eq('user_id', userId)
    .gte('scheduled_for', new Date().toISOString())
    .order('scheduled_for', { ascending: true })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as Workout[];
}

export async function listCompleted(userId: string, limit = 30): Promise<CompletedWorkout[]> {
  const sb = getSupabase();
  const { data, error } = await sb
    .from('completed_workouts')
    .select('*')
    .eq('user_id', userId)
    .order('finished_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as CompletedWorkout[];
}

export async function save(workout: Workout): Promise<void> {
  const sb = getSupabase();
  const { error } = await sb.from('workout_history').upsert(workout, { onConflict: 'id' });
  if (error) throw error;
}

export async function complete(completed: CompletedWorkout): Promise<void> {
  const sb = getSupabase();
  const { error } = await sb.from('completed_workouts').insert(completed);
  if (error) throw error;
}
