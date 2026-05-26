import type { Exercise, MuscleFatigue } from '../types';
import { FatigueEngine } from './fatigue';

/**
 * Hard guard rails enforced before any workout reaches the user.
 */
export class SafetyEngine {
  static isMuscleBlocked(muscle: string, fatigue: MuscleFatigue[]): boolean {
    const f = fatigue.find((x) => x.muscle === muscle);
    return !!f && FatigueEngine.isOvertrained(f);
  }

  static isExerciseBlocked(
    exercise: Exercise,
    opts: { fatigue: MuscleFatigue[]; injuries: string[]; disliked: string[] }
  ): { blocked: boolean; reason?: string } {
    if (opts.disliked.includes(exercise.id)) {
      return { blocked: true, reason: 'user_disliked' };
    }
    if (SafetyEngine.isMuscleBlocked(exercise.target, opts.fatigue)) {
      return { blocked: true, reason: 'overtrained' };
    }
    const lowerName = exercise.name.toLowerCase();
    for (const injury of opts.injuries) {
      const i = injury.toLowerCase();
      if (i.includes('knee') && /(squat|lunge|jump|deadlift)/.test(lowerName)) {
        return { blocked: true, reason: 'injury_knee' };
      }
      if (i.includes('back') && /(deadlift|good morning|bent.over)/.test(lowerName)) {
        return { blocked: true, reason: 'injury_back' };
      }
      if (i.includes('shoulder') && /(overhead|snatch|jerk|behind the neck)/.test(lowerName)) {
        return { blocked: true, reason: 'injury_shoulder' };
      }
    }
    return { blocked: false };
  }

  static pickSafeAlternative(
    blocked: Exercise,
    candidates: Exercise[],
    opts: { fatigue: MuscleFatigue[]; injuries: string[]; disliked: string[] }
  ): Exercise | null {
    return (
      candidates.find(
        (c) =>
          c.id !== blocked.id &&
          c.target === blocked.target &&
          !SafetyEngine.isExerciseBlocked(c, opts).blocked
      ) ?? null
    );
  }
}
