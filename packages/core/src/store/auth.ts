import { create } from 'zustand';
import { getSupabase } from '../supabase/client';

interface AuthState {
  userId: string | null;
  email: string | null;
  status: 'loading' | 'authenticated' | 'unauthenticated';
  init: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<void>;
  signInWithGoogle: (redirectTo: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  userId: null,
  email: null,
  status: 'loading',

  init: async () => {
    const sb = getSupabase();
    const { data } = await sb.auth.getSession();
    if (data.session) {
      set({
        userId: data.session.user.id,
        email: data.session.user.email ?? null,
        status: 'authenticated',
      });
    } else {
      set({ userId: null, email: null, status: 'unauthenticated' });
    }
    sb.auth.onAuthStateChange((_event, session) => {
      if (session) {
        set({
          userId: session.user.id,
          email: session.user.email ?? null,
          status: 'authenticated',
        });
      } else {
        set({ userId: null, email: null, status: 'unauthenticated' });
      }
    });
  },

  signInWithEmail: async (email, password) => {
    const { error } = await getSupabase().auth.signInWithPassword({ email, password });
    if (error) throw error;
  },

  signUpWithEmail: async (email, password) => {
    const { error } = await getSupabase().auth.signUp({ email, password });
    if (error) throw error;
  },

  signInWithGoogle: async (redirectTo) => {
    const { error } = await getSupabase().auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    });
    if (error) throw error;
  },

  signOut: async () => {
    await getSupabase().auth.signOut();
    set({ userId: null, email: null, status: 'unauthenticated' });
  },
}));
