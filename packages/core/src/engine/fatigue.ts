import type { CompletedWorkout, MuscleFatigue, MuscleGroup } from '../types';

/**
 * Per-muscle fatigue model.
 *
 * - Each completed set adds load (volume * intensity) → fatigue.
 * - Fatigue decays exponentially toward 0 with a half-life of 36 h.
 * - Anything > 70% blocks the muscle from being programmed by the AI.
 */
export class FatigueEngine {
  private static readonly HALF_LIFE_HOURS = 36;
  private static readonly LOAD_PER_SET = 4; // % per quality set
  private static readonly OVERTRAIN_THRESHOLD = 70;

  static decay(prev: number, hoursSince: number): number {
    const k = Math.LN2 / FatigueEngine.HALF_LIFE_HOURS;
    return Math.max(0, prev * Math.exp(-k * hoursSince));
  }

  static applyWorkout(
    current: MuscleFatigue[],
    workout: CompletedWorkout,
    now = new Date()
  ): MuscleFatigue[] {
    const map = new Map<MuscleGroup, MuscleFatigue>(current.map((c) => [c.muscle, c]));

    // 1. decay all existing
    for (const f of map.values()) {
      const last = new Date(f.last_trained_at).getTime();
      const hours = (now.getTime() - last) / 3_600_000;
      f.fatigue = FatigueEngine.decay(f.fatigue, hours);
    }

    // 2. add new load
    for (const ex of workout.exercises) {
      const completedSets = ex.sets.filter((s) => s.completed !== false).length;
      const load = completedSets * FatigueEngine.LOAD_PER_SET;
      const muscle = ex.target_muscle;
      const existing = map.get(muscle);
      const next: MuscleFatigue = existing
        ? {
            ...existing,
            fatigue: Math.min(100, existing.fatigue + load),
            last_trained_at: now.toISOString(),
            updated_at: now.toISOString(),
          }
        : {
            user_id: workout.user_id,
            muscle,
            fatigue: Math.min(100, load),
            last_trained_at: now.toISOString(),
            updated_at: now.toISOString(),
          };
      map.set(muscle, next);
    }

    return Array.from(map.values());
  }

  static isOvertrained(f: MuscleFatigue): boolean {
    return f.fatigue >= FatigueEngine.OVERTRAIN_THRESHOLD;
  }

  static recoveryStatus(fatigue: number): 'fresh' | 'mild' | 'fatigued' | 'overtrained' {
    if (fatigue < 25) return 'fresh';
    if (fatigue < 50) return 'mild';
    if (fatigue < FatigueEngine.OVERTRAIN_THRESHOLD) return 'fatigued';
    return 'overtrained';
  }
}
