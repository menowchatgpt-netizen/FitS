import type { Exercise, Equipment, MuscleGroup } from '../types';

const EQUIPMENT_MAP: Record<Equipment, string[]> = {
  barbell: ['barbell'],
  dumbbell: ['dumbbell'],
  kettlebell: ['kettlebell'],
  machine: ['leverage machine', 'sled machine', 'smith machine'],
  cable: ['cable'],
  bodyweight: ['body weight', 'assisted'],
  resistance_band: ['band', 'resistance band'],
  pull_up_bar: ['body weight'],
  bench: ['body weight', 'dumbbell', 'barbell'],
  squat_rack: ['barbell'],
  cardio_machine: ['stationary bike', 'elliptical machine', 'rowing machine', 'stepmill machine'],
  medicine_ball: ['medicine ball'],
};

export function filterByEquipment(
  exercises: Exercise[],
  available: Equipment[]
): Exercise[] {
  if (available.length === 0) return exercises;
  const allowed = new Set(available.flatMap((e) => EQUIPMENT_MAP[e]));
  return exercises.filter((ex) => allowed.has(ex.equipment.toLowerCase()));
}

export function filterByMuscle(exercises: Exercise[], muscles: MuscleGroup[]): Exercise[] {
  if (muscles.length === 0) return exercises;
  const set = new Set(muscles);
  return exercises.filter(
    (ex) => set.has(ex.target) || ex.secondaryMuscles.some((m) => set.has(m))
  );
}

/**
 * Conservative injury filter — keyword based.
 * The fitness engine layers this on top of explicit AI safety rules.
 */
export function filterByInjury(exercises: Exercise[], injuries: string[]): Exercise[] {
  if (injuries.length === 0) return exercises;
  const lower = injuries.map((i) => i.toLowerCase());
  const blockers: Record<string, string[]> = {
    knee: ['squat', 'lunge', 'jump', 'deadlift'],
    lower_back: ['deadlift', 'good morning', 'bent-over'],
    shoulder: ['overhead press', 'snatch', 'jerk', 'behind the neck'],
    elbow: ['skullcrusher', 'close-grip bench'],
    wrist: ['handstand', 'planche'],
  };
  return exercises.filter((ex) => {
    const name = ex.name.toLowerCase();
    return !lower.some((injury) =>
      (blockers[injury] ?? []).some((kw) => name.includes(kw))
    );
  });
}
