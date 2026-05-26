import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme, type Theme } from '@fits/ui';
import { useThemeStore } from '@fits/core';

const ThemeCtx = createContext<Theme>(darkTheme);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useThemeStore((s) => s.mode);
  const sys = useColorScheme();

  const theme = useMemo<Theme>(() => {
    const resolved = mode === 'system' ? (sys === 'light' ? 'light' : 'dark') : mode;
    return resolved === 'light' ? lightTheme : darkTheme;
  }, [mode, sys]);

  return <ThemeCtx.Provider value={theme}>{children}</ThemeCtx.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeCtx);
}
