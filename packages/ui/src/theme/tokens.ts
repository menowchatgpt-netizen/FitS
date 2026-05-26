/**
 * Cross-theme primitives. Themes pick from this palette.
 *
 * Naming follows: `name<scale>` where scale is a perceptual lightness step.
 * These tokens are intentionally generous — themes choose, components never reach in.
 */
export const palette = {
  // Neutrals — cinematic
  ink900: '#06070A', // near-black with cool cast
  ink850: '#0B0D12',
  ink800: '#0F1219',
  ink700: '#161A23',
  ink600: '#1F2431',
  ink500: '#2A3142',
  ink400: '#3A4256',
  ink300: '#5B6478',
  ink200: '#8C95A8',
  ink100: '#C4CAD7',
  ink50: '#EAEDF3',
  white: '#FFFFFF',

  // Luxury light bases — never plain white
  pearl50: '#FAFAF7',
  pearl100: '#F3F2EC',
  pearl200: '#E9E7DF',
  pearl300: '#D9D6CB',
  champagne400: '#B8B0A0',
  graphite700: '#2B2A28',
  graphite900: '#121110',

  // Brand accents — futuristic gradient base
  cyan400: '#22E0D5',
  cyan500: '#0EC5C0',
  violet400: '#9C7CFF',
  violet500: '#7A4DFF',
  blue500: '#3D8BFD',
  amber500: '#F5B458',
  rose500: '#FF6A8A',
  emerald500: '#34D49A',

  // Status
  successDark: '#32C28A',
  warningDark: '#F0B146',
  dangerDark: '#FF5F70',
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

const SPACING_BASE = 4;
export const spacing = (n: number): number => SPACING_BASE * n;

export const typographyDark = {
  display: { family: 'Inter, SF Pro Display, system-ui', weight: '800', letterSpacing: -0.6 },
  heading: { family: 'Inter, SF Pro Display, system-ui', weight: '700', letterSpacing: -0.3 },
  body: { family: 'Inter, SF Pro Text, system-ui', weight: '500', letterSpacing: 0 },
  mono: { family: 'JetBrains Mono, ui-monospace, SFMono-Regular', weight: '500', letterSpacing: 0 },
} as const;

export const motion = {
  ease: [0.22, 1, 0.36, 1] as const, // smooth out-quint
  easeCinematic: [0.16, 1, 0.3, 1] as const, // smoother for hero
  spring: { damping: 18, stiffness: 220, mass: 1 },
  durationFast: 180,
  durationStandard: 320,
  durationSlow: 540,
} as const;
