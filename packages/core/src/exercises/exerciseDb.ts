import { getFitsEnv } from '../utils/env';
import type { Exercise, BodyPart, MuscleGroup } from '../types';

/**
 * Tiny in-memory cache. The PWA service worker / RN AsyncStorage layer above
 * persists this longer-term; the engine treats this as the source of truth in-process.
 */
class Cache<K, V> {
  private map = new Map<K, { value: V; exp: number }>();
  constructor(private ttlMs: number) {}
  get(key: K): V | undefined {
    const hit = this.map.get(key);
    if (!hit) return undefined;
    if (Date.now() > hit.exp) {
      this.map.delete(key);
      return undefined;
    }
    return hit.value;
  }
  set(key: K, value: V): void {
    this.map.set(key, { value, exp: Date.now() + this.ttlMs });
  }
}

/**
 * ExerciseDB — the canonical exercise catalogue.
 * The AI engine ALWAYS validates suggestions against this dataset.
 */
export class ExerciseDB {
  private all = new Cache<'all', Exercise[]>(1000 * 60 * 60 * 24);
  private byBodyPart = new Cache<BodyPart, Exercise[]>(1000 * 60 * 60 * 24);
  private byMuscle = new Cache<MuscleGroup, Exercise[]>(1000 * 60 * 60 * 24);

  private headers(): Record<string, string> {
    const env = getFitsEnv();
    return {
      'X-RapidAPI-Key': env.EXERCISEDB_API_KEY,
      'X-RapidAPI-Host': env.EXERCISEDB_HOST,
    };
  }

  private base(): string {
    const env = getFitsEnv();
    return `https://${env.EXERCISEDB_HOST}`;
  }

  async listAll(): Promise<Exercise[]> {
    const cached = this.all.get('all');
    if (cached) return cached;
    const res = await fetch(`${this.base()}/exercises?limit=2000`, { headers: this.headers() });
    if (!res.ok) throw new Error(`ExerciseDB ${res.status}`);
    const data = (await res.json()) as Exercise[];
    this.all.set('all', data);
    return data;
  }

  async byBody(part: BodyPart): Promise<Exercise[]> {
    const cached = this.byBodyPart.get(part);
    if (cached) return cached;
    const res = await fetch(
      `${this.base()}/exercises/bodyPart/${encodeURIComponent(part)}`,
      { headers: this.headers() }
    );
    if (!res.ok) throw new Error(`ExerciseDB ${res.status}`);
    const data = (await res.json()) as Exercise[];
    this.byBodyPart.set(part, data);
    return data;
  }

  async byTarget(muscle: MuscleGroup): Promise<Exercise[]> {
    const cached = this.byMuscle.get(muscle);
    if (cached) return cached;
    const res = await fetch(
      `${this.base()}/exercises/target/${encodeURIComponent(muscle)}`,
      { headers: this.headers() }
    );
    if (!res.ok) throw new Error(`ExerciseDB ${res.status}`);
    const data = (await res.json()) as Exercise[];
    this.byMuscle.set(muscle, data);
    return data;
  }

  async byId(id: string): Promise<Exercise | null> {
    const all = await this.listAll();
    return all.find((e) => e.id === id) ?? null;
  }
}
