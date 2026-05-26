import type { ProgressionLog, WorkoutSet } from '../types';

/**
 * Progressive overload engine.
 *
 * Strategy: double-progression.
 * - If the user hit the top of the rep range with RIR ≥ 1 last session → +2.5kg.
 * - Else if they hit the bottom of the rep range → +1 rep.
 * - Else repeat last load.
 */
export class ProgressionEngine {
  static estimateOneRM(weight: number, reps: number): number {
    // Epley formula
    return weight * (1 + reps / 30);
  }

  static suggestNext(
    history: ProgressionLog[],
    repRange: { min: number; max: number }
  ): { weight_kg: number | null; reps: number } {
    if (history.length === 0) {
      return { weight_kg: null, reps: repRange.min };
    }
    const last = history[0]!;
    const lastWeight = last.best_set_weight_kg ?? null;
    const lastReps = last.best_set_reps;

    if (lastReps >= repRange.max) {
      return {
        weight_kg: lastWeight !== null ? +(lastWeight + 2.5).toFixed(2) : null,
        reps: repRange.min,
      };
    }
    if (lastReps <= repRange.min) {
      return { weight_kg: lastWeight, reps: lastReps + 1 };
    }
    return { weight_kg: lastWeight, reps: lastReps + 1 };
  }

  static volumeOf(sets: WorkoutSet[]): number {
    return sets.reduce(
      (sum, s) => sum + (s.weight_kg ?? 0) * s.reps * (s.completed === false ? 0 : 1),
      0
    );
  }
}
