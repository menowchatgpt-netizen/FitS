import { create } from 'zustand';
import * as chatRepo from '../supabase/repositories/chat';
import { askCoach } from '../ai/coach';
import type { ChatMessage, CoachContext } from '../types';

interface ChatState {
  messages: ChatMessage[];
  thinking: boolean;
  load: (userId: string) => Promise<void>;
  send: (args: { userId: string; context: CoachContext; text: string }) => Promise<void>;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  thinking: false,

  load: async (userId) => {
    const messages = await chatRepo.recent(userId);
    set({ messages });
  },

  send: async ({ userId, context, text }) => {
    const userMsg: ChatMessage = {
      id: cryptoId(),
      user_id: userId,
      role: 'user',
      content: text,
      created_at: new Date().toISOString(),
    };
    set({ messages: [...get().messages, userMsg], thinking: true });
    await chatRepo.append(userMsg);

    try {
      const reply = await askCoach({
        context,
        history: get().messages,
        message: text,
      });
      const assistantMsg: ChatMessage = {
        id: cryptoId(),
        user_id: userId,
        role: 'assistant',
        content: reply.text,
        attachment: reply.attachment,
        created_at: new Date().toISOString(),
      };
      await chatRepo.append(assistantMsg);
      set({ messages: [...get().messages, assistantMsg] });
    } catch (e) {
      const fallback: ChatMessage = {
        id: cryptoId(),
        user_id: userId,
        role: 'assistant',
        content:
          'I had a hiccup reaching the coaching engine. Try again in a moment — your data is safe.',
        created_at: new Date().toISOString(),
      };
      set({ messages: [...get().messages, fallback] });
      throw e;
    } finally {
      set({ thinking: false });
    }
  },
}));

function cryptoId(): string {
  const c = (globalThis as { crypto?: Crypto }).crypto;
  return c?.randomUUID?.() ?? Math.random().toString(36).slice(2);
}
