import { create } from 'zustand';

export type ThemeMode = 'dark' | 'light' | 'system';

interface ThemeState {
  mode: ThemeMode;
  resolved: 'dark' | 'light';
  setMode: (mode: ThemeMode) => void;
  setSystemPref: (pref: 'dark' | 'light') => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: 'dark',
  resolved: 'dark',
  setMode: (mode) => {
    const sys = get().resolved;
    set({ mode, resolved: mode === 'system' ? sys : mode });
  },
  setSystemPref: (pref) => {
    if (get().mode === 'system') set({ resolved: pref });
  },
}));
