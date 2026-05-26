/**
 * Mirror of the ExerciseDB schema — our single source of truth.
 * The AI is forbidden to invent exercises outside this catalogue.
 */
export interface Exercise {
  id: string;
  name: string;
  bodyPart: BodyPart;
  target: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: string;
  gifUrl: string;
  instructions: string[];
}

export type BodyPart =
  | 'back'
  | 'cardio'
  | 'chest'
  | 'lower arms'
  | 'lower legs'
  | 'neck'
  | 'shoulders'
  | 'upper arms'
  | 'upper legs'
  | 'waist';

export type MuscleGroup =
  | 'abductors'
  | 'abs'
  | 'adductors'
  | 'biceps'
  | 'calves'
  | 'cardiovascular system'
  | 'delts'
  | 'forearms'
  | 'glutes'
  | 'hamstrings'
  | 'lats'
  | 'levator scapulae'
  | 'pectorals'
  | 'quads'
  | 'serratus anterior'
  | 'spine'
  | 'traps'
  | 'triceps'
  | 'upper back';
