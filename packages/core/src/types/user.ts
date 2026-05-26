export type Gender = 'male' | 'female' | 'other' | 'prefer_not_to_say';

export type FitnessGoal =
  | 'build_muscle'
  | 'lose_fat'
  | 'gain_strength'
  | 'improve_endurance'
  | 'general_fitness'
  | 'mobility';

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export type WorkoutLocation = 'gym' | 'home' | 'outdoor' | 'hybrid';

export type WorkoutStyle =
  | 'strength'
  | 'hypertrophy'
  | 'hiit'
  | 'crossfit'
  | 'calisthenics'
  | 'mobility'
  | 'mixed';

export type DietaryPreference =
  | 'omnivore'
  | 'vegetarian'
  | 'vegan'
  | 'pescatarian'
  | 'keto'
  | 'paleo'
  | 'no_preference';

export type Equipment =
  | 'barbell'
  | 'dumbbell'
  | 'kettlebell'
  | 'machine'
  | 'cable'
  | 'bodyweight'
  | 'resistance_band'
  | 'pull_up_bar'
  | 'bench'
  | 'squat_rack'
  | 'cardio_machine'
  | 'medicine_ball';

export type Locale = 'en' | 'ru';

export interface UserProfile {
  id: string;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  locale: Locale;
  theme: 'dark' | 'light' | 'system';
  created_at: string;
  updated_at: string;
}

export interface OnboardingAnswers {
  user_id: string;
  gender: Gender;
  age: number;
  height_cm: number;
  weight_kg: number;
  goal: FitnessGoal;
  experience: ExperienceLevel;
  injuries: string[];
  equipment: Equipment[];
  location: WorkoutLocation;
  weekly_days: number; // 1..7
  style: WorkoutStyle;
  disliked_exercises: string[]; // exerciseDB ids
  dietary: DietaryPreference;
  completed_at: string;
}
