import type { Theme } from './types';
import { palette, radius, spacing, typographyDark, motion } from './tokens';

/**
 * Light theme — luxury, NOT plain white.
 * Pearl + champagne + graphite. Apple-store premium feel.
 */
export const lightTheme: Theme = {
  name: 'light',
  colors: {
    background: palette.pearl50,
    surface: palette.white,
    surfaceElevated: palette.pearl100,
    glass: 'rgba(255, 255, 255, 0.72)',

    text: palette.graphite900,
    textMuted: palette.graphite700,
    textSubtle: palette.champagne400,

    accent: palette.violet500,
    accentMuted: 'rgba(122, 77, 255, 0.10)',
    aiGlow: palette.violet500,

    success: palette.successDark,
    warning: palette.warningDark,
    danger: palette.dangerDark,

    border: 'rgba(18, 17, 16, 0.06)',
    borderStrong: 'rgba(18, 17, 16, 0.12)',

    recoveryFresh: palette.successDark,
    recoveryMild: palette.cyan500,
    recoveryFatigued: palette.warningDark,
    recoveryOvertrained: palette.dangerDark,
  },
  gradients: {
    hero: ['#FBFAF6', '#F0EDE3', '#FBFAF6'] as const,
    aiAmbient: ['#F4F0FF', '#FBFAF6', '#FFFFFF'] as const,
    cardSheen: ['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.65)'] as const,
    accent: [palette.violet500, palette.blue500] as const,
  },
  shadows: {
    card: '0 14px 40px -16px rgba(43, 42, 40, 0.18), 0 1px 0 rgba(255,255,255,0.7) inset',
    modal: '0 30px 80px -20px rgba(43, 42, 40, 0.22)',
    aiGlow: '0 0 40px -10px rgba(122, 77, 255, 0.45), 0 0 0 1px rgba(122, 77, 255, 0.15)',
  },
  motion,
  radius,
  spacing,
  typography: typographyDark,
};
