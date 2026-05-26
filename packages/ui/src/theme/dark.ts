import type { Theme } from './types';
import { palette, radius, spacing, typographyDark, motion } from './tokens';

/**
 * Dark theme — cinematic, futuristic, immersive.
 * Inspired by late-night gym lighting + sci-fi cockpit panels.
 */
export const darkTheme: Theme = {
  name: 'dark',
  colors: {
    background: palette.ink900,
    surface: palette.ink800,
    surfaceElevated: palette.ink700,
    glass: 'rgba(20, 24, 33, 0.62)',

    text: palette.ink50,
    textMuted: palette.ink200,
    textSubtle: palette.ink300,

    accent: palette.cyan400,
    accentMuted: 'rgba(34, 224, 213, 0.16)',
    aiGlow: palette.violet400,

    success: palette.emerald500,
    warning: palette.amber500,
    danger: palette.dangerDark,

    border: 'rgba(255, 255, 255, 0.06)',
    borderStrong: 'rgba(255, 255, 255, 0.12)',

    recoveryFresh: palette.emerald500,
    recoveryMild: palette.cyan400,
    recoveryFatigued: palette.amber500,
    recoveryOvertrained: palette.dangerDark,
  },
  gradients: {
    hero: ['#0A0E18', '#101A2C', '#0D1322'] as const,
    aiAmbient: ['#1A1140', '#0E0B22', '#06070A'] as const,
    cardSheen: ['rgba(255,255,255,0.04)', 'rgba(255,255,255,0)'] as const,
    accent: [palette.cyan400, palette.violet400] as const,
  },
  shadows: {
    card: '0 12px 40px -12px rgba(0,0,0,0.55), 0 1px 0 rgba(255,255,255,0.04) inset',
    modal: '0 30px 80px -20px rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.05) inset',
    aiGlow: '0 0 40px -8px rgba(156, 124, 255, 0.55), 0 0 0 1px rgba(156, 124, 255, 0.25)',
  },
  motion,
  radius,
  spacing,
  typography: typographyDark,
};
