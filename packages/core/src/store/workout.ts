import { create } from 'zustand';
import * as workoutsRepo from '../supabase/repositories/workouts';
import type { CompletedWorkout, Workout } from '../types';

interface WorkoutState {
  upcoming: Workout[];
  completed: CompletedWorkout[];
  active: Workout | null;
  load: (userId: string) => Promise<void>;
  start: (workout: Workout) => void;
  finish: (completed: CompletedWorkout) => Promise<void>;
}

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
  upcoming: [],
  completed: [],
  active: null,

  load: async (userId) => {
    const [upcoming, completed] = await Promise.all([
      workoutsRepo.listUpcoming(userId),
      workoutsRepo.listCompleted(userId),
    ]);
    set({ upcoming, completed });
  },

  start: (workout) => set({ active: workout }),

  finish: async (completed) => {
    await workoutsRepo.complete(completed);
    set({
      active: null,
      completed: [completed, ...get().completed],
    });
  },
}));
