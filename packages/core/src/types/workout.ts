import type { MuscleGroup } from './exercise';

export type SplitType =
  | 'push_pull_legs'
  | 'upper_lower'
  | 'full_body'
  | 'bro_split'
  | 'custom';

export interface WorkoutSet {
  reps: number;
  weight_kg?: number; // undefined for bodyweight
  rir?: number; // reps in reserve
  rpe?: number; // rate of perceived exertion 1-10
  rest_seconds: number;
  completed?: boolean;
  notes?: string;
}

export interface WorkoutExercise {
  exercise_id: string; // ExerciseDB id
  exercise_name: string; // denormalized for offline display
  order: number;
  sets: WorkoutSet[];
  target_muscle: MuscleGroup;
  notes?: string;
}

export interface Workout {
  id: string;
  user_id: string;
  name: string;
  split_type: SplitType;
  scheduled_for: string; // ISO date
  duration_minutes: number;
  exercises: WorkoutExercise[];
  warmup: WorkoutExercise[];
  cooldown: WorkoutExercise[];
  ai_generated: boolean;
  generation_seed?: string; // hash of inputs that produced this plan
  created_at: string;
}

export interface CompletedWorkout {
  id: string;
  workout_id: string;
  user_id: string;
  started_at: string;
  finished_at: string;
  total_volume_kg: number;
  perceived_difficulty: number; // 1-10
  felt_good: boolean;
  notes?: string;
  exercises: WorkoutExercise[]; // actual completed sets
}
