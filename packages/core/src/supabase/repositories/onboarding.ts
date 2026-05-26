import { getSupabase } from '../client';
import type { OnboardingAnswers } from '../../types';

export async function get(userId: string): Promise<OnboardingAnswers | null> {
  const sb = getSupabase();
  const { data, error } = await sb
    .from('onboarding_answers')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return (data as OnboardingAnswers) ?? null;
}

export async function save(answers: OnboardingAnswers): Promise<void> {
  const sb = getSupabase();
  const { error } = await sb
    .from('onboarding_answers')
    .upsert(answers, { onConflict: 'user_id' });
  if (error) throw error;
}

export async function isComplete(userId: string): Promise<boolean> {
  const a = await get(userId);
  return !!a?.completed_at;
}
