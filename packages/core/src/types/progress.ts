import type { MuscleGroup } from './exercise';

export interface BodyMeasurement {
  id: string;
  user_id: string;
  recorded_at: string;
  weight_kg?: number;
  body_fat_pct?: number;
  chest_cm?: number;
  waist_cm?: number;
  hips_cm?: number;
  arm_cm?: number;
  thigh_cm?: number;
  notes?: string;
}

/**
 * Per-muscle fatigue, 0..100. 0 = fully recovered, 100 = max trained.
 * Decays exponentially over time.
 */
export interface MuscleFatigue {
  user_id: string;
  muscle: MuscleGroup;
  fatigue: number; // 0..100
  last_trained_at: string;
  updated_at: string;
}

export interface ProgressionLog {
  id: string;
  user_id: string;
  exercise_id: string;
  recorded_at: string;
  best_set_weight_kg?: number;
  best_set_reps: number;
  est_one_rep_max_kg?: number;
  total_volume_kg: number;
}

export interface Streak {
  current: number;
  longest: number;
  last_workout_date: string | null;
}
