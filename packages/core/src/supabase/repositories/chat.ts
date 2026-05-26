import { getSupabase } from '../client';
import type { ChatMessage } from '../../types';

export async function recent(userId: string, limit = 50): Promise<ChatMessage[]> {
  const sb = getSupabase();
  const { data, error } = await sb
    .from('ai_chat_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return ((data ?? []) as ChatMessage[]).reverse();
}

export async function append(message: ChatMessage): Promise<void> {
  const sb = getSupabase();
  const { error } = await sb.from('ai_chat_history').insert(message);
  if (error) throw error;
}
