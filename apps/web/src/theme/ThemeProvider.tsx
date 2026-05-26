import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { darkTheme, lightTheme, type Theme } from '@fits/ui';
import { useThemeStore } from '@fits/core';

const ThemeCtx = createContext<Theme>(darkTheme);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useThemeStore((s) => s.mode);
  const setSystemPref = useThemeStore((s) => s.setSystemPref);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemPref(mq.matches ? 'dark' : 'light');
    const onChange = (e: MediaQueryListEvent) => setSystemPref(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [setSystemPref]);

  const theme = useMemo(() => {
    const sys = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const resolved = mode === 'system' ? sys : mode;
    return resolved === 'light' ? lightTheme : darkTheme;
  }, [mode]);

  useEffect(() => {
    document.documentElement.style.setProperty('--bg', theme.colors.background);
    document.documentElement.style.setProperty('--text', theme.colors.text);
    document.body.style.background = theme.colors.background;
    document.body.style.color = theme.colors.text;
  }, [theme]);

  return <ThemeCtx.Provider value={theme}>{children}</ThemeCtx.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeCtx);
}
