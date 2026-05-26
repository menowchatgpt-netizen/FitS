import type {
  Exercise,
  MuscleFatigue,
  MuscleGroup,
  OnboardingAnswers,
  SplitType,
  Workout,
  WorkoutExercise,
} from '../types';
import { SafetyEngine } from './safety';
import { filterByEquipment, filterByInjury } from '../exercises/filters';

interface SplitTemplate {
  name: string;
  targets: MuscleGroup[];
}

const SPLITS: Record<SplitType, SplitTemplate[]> = {
  push_pull_legs: [
    { name: 'Push', targets: ['pectorals', 'delts', 'triceps'] },
    { name: 'Pull', targets: ['lats', 'upper back', 'biceps'] },
    { name: 'Legs', targets: ['quads', 'hamstrings', 'glutes', 'calves'] },
  ],
  upper_lower: [
    { name: 'Upper', targets: ['pectorals', 'lats', 'delts', 'biceps', 'triceps'] },
    { name: 'Lower', targets: ['quads', 'hamstrings', 'glutes', 'calves', 'abs'] },
  ],
  full_body: [
    {
      name: 'Full Body',
      targets: ['pectorals', 'lats', 'quads', 'hamstrings', 'delts', 'abs'],
    },
  ],
  bro_split: [
    { name: 'Chest', targets: ['pectorals'] },
    { name: 'Back', targets: ['lats', 'upper back'] },
    { name: 'Shoulders', targets: ['delts'] },
    { name: 'Arms', targets: ['biceps', 'triceps'] },
    { name: 'Legs', targets: ['quads', 'hamstrings', 'glutes'] },
  ],
  custom: [],
};

/**
 * Smart Workout Generator.
 *
 * Pipeline:
 *   onboarding + fatigue + history
 *     → choose split slot
 *     → filter exercises (equipment, injury, dislike)
 *     → drop overtrained muscles
 *     → balance compounds first, isolation last
 *     → attach warm-up + cooldown
 */
export class WorkoutGenerator {
  static suggestSplit(weekly_days: number): SplitType {
    if (weekly_days <= 2) return 'full_body';
    if (weekly_days === 3) return 'full_body';
    if (weekly_days === 4) return 'upper_lower';
    if (weekly_days >= 5) return 'push_pull_legs';
    return 'full_body';
  }

  static generate(args: {
    user_id: string;
    answers: OnboardingAnswers;
    fatigue: MuscleFatigue[];
    catalogue: Exercise[];
    splitType?: SplitType;
    slotIndex?: number;
    scheduledFor: Date;
  }): Workout {
    const split = args.splitType ?? WorkoutGenerator.suggestSplit(args.answers.weekly_days);
    const templates = SPLITS[split];
    const slot = templates[(args.slotIndex ?? 0) % Math.max(templates.length, 1)] ?? {
      name: 'Full Body',
      targets: [] as MuscleGroup[],
    };

    // 1. Pre-filter the catalogue by user constraints
    let pool = filterByEquipment(args.catalogue, args.answers.equipment);
    pool = filterByInjury(pool, args.answers.injuries);
    pool = pool.filter((ex) => !args.answers.disliked_exercises.includes(ex.id));

    // 2. Drop overtrained muscles
    const safeTargets = slot.targets.filter(
      (m) => !SafetyEngine.isMuscleBlocked(m, args.fatigue)
    );
    const targets = safeTargets.length ? safeTargets : slot.targets;

    // 3. For each target muscle, pick 1 compound + 1 isolation
    const picked: Exercise[] = [];
    for (const target of targets) {
      const forMuscle = pool.filter((e) => e.target === target);
      if (forMuscle.length === 0) continue;
      const compound = forMuscle.find((e) => e.secondaryMuscles.length >= 2);
      const isolation = forMuscle.find((e) => e.secondaryMuscles.length <= 1);
      if (compound) picked.push(compound);
      if (isolation && isolation.id !== compound?.id) picked.push(isolation);
    }

    // 4. Trim to a reasonable session length
    const exerciseCount = args.answers.experience === 'beginner' ? 5 : 7;
    const trimmed = picked.slice(0, exerciseCount);

    const exercises: WorkoutExercise[] = trimmed.map((ex, i) => ({
      exercise_id: ex.id,
      exercise_name: ex.name,
      order: i,
      target_muscle: ex.target,
      sets: defaultSetsFor(args.answers, ex.target),
    }));

    return {
      id: cryptoRandomId(),
      user_id: args.user_id,
      name: `${slot.name} — ${args.scheduledFor.toLocaleDateString()}`,
      split_type: split,
      scheduled_for: args.scheduledFor.toISOString(),
      duration_minutes: estimateDuration(exercises.length),
      exercises,
      warmup: buildWarmup(targets),
      cooldown: buildCooldown(targets),
      ai_generated: true,
      generation_seed: hashSeed(args.user_id, args.scheduledFor),
      created_at: new Date().toISOString(),
    };
  }
}

function defaultSetsFor(
  a: OnboardingAnswers,
  _muscle: MuscleGroup
): { reps: number; rest_seconds: number }[] {
  const isStrength = a.style === 'strength';
  const sets = a.experience === 'beginner' ? 3 : 4;
  return Array.from({ length: sets }, () => ({
    reps: isStrength ? 5 : a.style === 'hypertrophy' ? 10 : 12,
    rest_seconds: isStrength ? 180 : 75,
  }));
}

function buildWarmup(_targets: MuscleGroup[]): WorkoutExercise[] {
  return []; // populated post-MVP from a curated subset
}

function buildCooldown(_targets: MuscleGroup[]): WorkoutExercise[] {
  return [];
}

function estimateDuration(exerciseCount: number): number {
  return Math.round(8 + exerciseCount * 7);
}

function cryptoRandomId(): string {
  // Cross-platform: RN exposes globalThis.crypto, modern browsers too
  const c =
    typeof globalThis !== 'undefined' && (globalThis as { crypto?: Crypto }).crypto;
  if (c?.randomUUID) return c.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function hashSeed(userId: string, date: Date): string {
  return `${userId.slice(0, 8)}-${date.toISOString().slice(0, 10)}`;
}
