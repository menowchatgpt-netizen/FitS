import { create } from 'zustand';
import * as profilesRepo from '../supabase/repositories/profiles';
import * as onboardingRepo from '../supabase/repositories/onboarding';
import type { OnboardingAnswers, UserProfile } from '../types';

interface UserState {
  profile: UserProfile | null;
  onboarding: OnboardingAnswers | null;
  loading: boolean;
  load: () => Promise<void>;
  saveOnboarding: (answers: OnboardingAnswers) => Promise<void>;
  updateProfile: (patch: Partial<UserProfile> & { id: string }) => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  profile: null,
  onboarding: null,
  loading: false,

  load: async () => {
    set({ loading: true });
    try {
      const profile = await profilesRepo.getCurrent();
      const onboarding = profile ? await onboardingRepo.get(profile.id) : null;
      set({ profile, onboarding });
    } finally {
      set({ loading: false });
    }
  },

  saveOnboarding: async (answers) => {
    await onboardingRepo.save(answers);
    set({ onboarding: answers });
  },

  updateProfile: async (patch) => {
    await profilesRepo.upsert(patch);
    const current = get().profile;
    if (current) set({ profile: { ...current, ...patch } });
  },
}));
