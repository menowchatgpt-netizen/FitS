import type { CompletedWorkout } from '../types';

/**
 * Closed-loop feedback. After every workout, derive simple signals
 * that the next generation cycle reads.
 */
export class FeedbackLoop {
  static analyze(completed: CompletedWorkout): {
    next_intensity_delta: number; // -1 deload, 0 hold, +1 push
    notes: string[];
  } {
    const notes: string[] = [];
    let delta = 0;

    if (completed.perceived_difficulty <= 5 && completed.felt_good) {
      delta = +1;
      notes.push('Easy session — increasing intensity next time.');
    } else if (completed.perceived_difficulty >= 9 || !completed.felt_good) {
      delta = -1;
      notes.push('Hard session — programming a deload.');
    } else {
      notes.push('On target — maintaining intensity.');
    }

    const completedRatio =
      completed.exercises.reduce((acc, e) => {
        const total = e.sets.length;
        const done = e.sets.filter((s) => s.completed !== false).length;
        return acc + done / Math.max(total, 1);
      }, 0) / Math.max(completed.exercises.length, 1);

    if (completedRatio < 0.7) {
      delta = Math.min(delta, -1);
      notes.push('Many skipped sets — reducing volume.');
    }

    return { next_intensity_delta: delta, notes };
  }
}
