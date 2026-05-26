import { GeminiClient } from './gemini';
import { buildCoachSystemPrompt, buildCoachUserPrompt } from './prompts';
import type { ChatAttachment, ChatMessage, CoachContext } from '../types';

export interface CoachResponse {
  text: string;
  attachment?: ChatAttachment;
}

const WORKOUT_DRAFT_RX = /```json\s*([\s\S]*?)```/m;

/**
 * High-level entry point used by both mobile and web.
 * - Streams nothing (free Gemini doesn't stream over REST anyway)
 * - Strips structured payload from the user-visible reply
 * - Validates exercise ids against the allow-list (anti-hallucination)
 */
export async function askCoach(args: {
  context: CoachContext;
  history: ChatMessage[];
  message: string;
}): Promise<CoachResponse> {
  const client = new GeminiClient();
  const raw = await client.generate({
    system: buildCoachSystemPrompt(args.context),
    history: args.history.map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    })),
    user: buildCoachUserPrompt(args.message),
  });

  const match = raw.match(WORKOUT_DRAFT_RX);
  let attachment: ChatAttachment | undefined;
  let text = raw;

  if (match?.[1]) {
    try {
      const parsed = JSON.parse(match[1]) as {
        kind?: string;
        exercises?: Array<{ exercise_id: string }>;
      };
      if (parsed.kind === 'workout_draft' && Array.isArray(parsed.exercises)) {
        const allowed = new Set(args.context.allowed_exercise_ids);
        const invalid = parsed.exercises.find((e) => !allowed.has(e.exercise_id));
        if (!invalid) {
          attachment = { kind: 'workout_draft', workout_id: 'pending' };
          text = raw.replace(WORKOUT_DRAFT_RX, '').trim();
        }
      }
    } catch {
      /* fall through with raw text */
    }
  }

  return { text, attachment };
}
