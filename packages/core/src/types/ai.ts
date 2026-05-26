export type ChatRole = 'system' | 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  user_id: string;
  role: ChatRole;
  content: string;
  /** Structured payload (e.g. workout draft) the AI may attach. */
  attachment?: ChatAttachment;
  created_at: string;
}

export type ChatAttachment =
  | { kind: 'workout_draft'; workout_id: string }
  | { kind: 'exercise_swap'; from: string; to: string; reason: string }
  | { kind: 'recovery_advice'; muscle_groups: string[] }
  | { kind: 'progress_summary'; period: 'week' | 'month' };

export interface CoachContext {
  /** Snapshot of profile + onboarding so the AI never asks twice. */
  profile_summary: string;
  /** Recent completed workouts (last 14 days). */
  recent_history: string;
  /** Current per-muscle fatigue %. */
  fatigue_snapshot: string;
  /** Allowed exercise ids (gating against hallucination). */
  allowed_exercise_ids: string[];
  locale: 'en' | 'ru';
}
