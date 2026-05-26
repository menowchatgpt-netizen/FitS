export interface ThemeColors {
  /** App background — base canvas */
  background: string;
  /** Slightly elevated surface (cards) */
  surface: string;
  /** Elevated above surface (modals, sheets) */
  surfaceElevated: string;
  /** Glass blur fallback color */
  glass: string;

  /** Primary text */
  text: string;
  /** Secondary / supporting text */
  textMuted: string;
  /** Tertiary / metadata */
  textSubtle: string;

  /** Brand accent — used sparingly */
  accent: string;
  accentMuted: string;
  /** AI chat signature glow */
  aiGlow: string;

  /** Status */
  success: string;
  warning: string;
  danger: string;

  /** Borders / dividers */
  border: string;
  borderStrong: string;

  /** Recovery levels */
  recoveryFresh: string;
  recoveryMild: string;
  recoveryFatigued: string;
  recoveryOvertrained: string;
}

export interface ThemeGradients {
  /** Hero / home dashboard background */
  hero: readonly [string, string, ...string[]];
  /** AI chat ambient gradient */
  aiAmbient: readonly [string, string, ...string[]];
  /** Card elevation gradient */
  cardSheen: readonly [string, string];
  /** Accent button */
  accent: readonly [string, string];
}

export interface ThemeShadows {
  /** Soft elevation under cards */
  card: string;
  /** Premium elevated modal */
  modal: string;
  /** AI glow */
  aiGlow: string;
}

export interface ThemeMotion {
  /** Standard easing for most transitions */
  ease: readonly [number, number, number, number];
  /** Cinematic easing for hero / large transitions */
  easeCinematic: readonly [number, number, number, number];
  /** Spring for micro-interactions */
  spring: { damping: number; stiffness: number; mass: number };
  /** Standard duration in ms */
  durationFast: number;
  durationStandard: number;
  durationSlow: number;
}

export interface Theme {
  name: 'dark' | 'light';
  colors: ThemeColors;
  gradients: ThemeGradients;
  shadows: ThemeShadows;
  motion: ThemeMotion;
  radius: { sm: number; md: number; lg: number; xl: number; pill: number };
  spacing: (n: number) => number;
  typography: {
    display: { family: string; weight: '700' | '800'; letterSpacing: number };
    heading: { family: string; weight: '600' | '700'; letterSpacing: number };
    body: { family: string; weight: '400' | '500'; letterSpacing: number };
    mono: { family: string; weight: '500'; letterSpacing: number };
  };
}
