import { useColorScheme } from 'react-native';

export type ColorScheme = 'light' | 'dark';

export interface ThemePalette {
  // Legacy keys preserved for existing skeleton/core callers
  background: string;
  surface: string;
  surfaceMuted: string;
  ink: string;
  mutedInk: string;
  teal: string;
  tealInk: string;
  amber: string;
  amberInk: string;
  sage: string;
  border: string;

  // Sunny Storybook Stage & Cozy Twilight roles
  glow: string;
  glowBorder: string;
  stageHalo: string;
  brand: string;
  brandLip: string;
  brandInk: string;
  brandSoft: string;
  success: string;
  successSoft: string;
  warning: string;
  warningFill: string;
  warningLip: string;
  warningSoft: string;
  warningBorder: string;
  danger: string;
  dangerLip: string;
  dangerInk: string;
  dangerSoft: string;
  info: string;
  infoSoft: string;
  ringTrack: string;
  barTrack: string;
  avatarCoral: string;
  avatarIndigo: string;
  pillBg: string;
  scrim: string;
}

export const lightPalette: ThemePalette = {
  background: '#FFF9F0',
  surface: '#FFFFFF',
  surfaceMuted: '#F5EFE5',
  ink: '#1E2540',
  mutedInk: '#4A5470',
  teal: '#0F7D6E',
  tealInk: '#FFFFFF',
  amber: '#8A4700',
  amberInk: '#FFFFFF',
  sage: '#156E40',
  border: '#E9DFCF',

  glow: '#FFEFD6',
  glowBorder: '#F2DEC0',
  stageHalo: '#E3F5F0',
  brand: '#0F7D6E',
  brandLip: '#0A594E',
  brandInk: '#FFFFFF',
  brandSoft: '#DCF3EC',
  success: '#156E40',
  successSoft: '#E3F7EC',
  warning: '#8A4700',
  warningFill: '#F59E0B',
  warningLip: '#B45309',
  warningSoft: '#FFF4D4',
  warningBorder: '#F4C45E',
  danger: '#A6342E',
  dangerLip: '#7B231E',
  dangerInk: '#FFFFFF',
  dangerSoft: '#FCECEB',
  info: '#1D5E8A',
  infoSoft: '#E4F1FA',
  ringTrack: '#C8ECE2',
  barTrack: '#FFF9E6',
  avatarCoral: '#C84E37',
  avatarIndigo: '#4F46E5',
  pillBg: 'rgba(255, 255, 255, 0.72)',
  scrim: 'rgba(30, 37, 64, 0.5)',
};

export const darkPalette: ThemePalette = {
  background: '#141828',
  surface: '#1D2238',
  surfaceMuted: '#282F4D',
  ink: '#F8F5EE',
  mutedInk: '#BCC4DE',
  teal: '#3DD1BB',
  tealInk: '#0D1C1B',
  amber: '#FCD34D',
  amberInk: '#1A1207',
  sage: '#6EE7B7',
  border: '#343D60',

  glow: '#1F253E',
  glowBorder: '#323B5E',
  stageHalo: '#183436',
  brand: '#3DD1BB',
  brandLip: '#1E9987',
  brandInk: '#0D1C1B',
  brandSoft: '#193B3B',
  success: '#6EE7B7',
  successSoft: '#163529',
  warning: '#FCD34D',
  warningFill: '#F59E0B',
  warningLip: '#B45309',
  warningSoft: '#2E2514',
  warningBorder: '#6B501D',
  danger: '#FCA5A5',
  dangerLip: '#B94A4A',
  dangerInk: '#260C0C',
  dangerSoft: '#341A1D',
  info: '#7DD3FC',
  infoSoft: '#162B42',
  ringTrack: '#254C4C',
  barTrack: '#231D11',
  avatarCoral: '#C84E37',
  avatarIndigo: '#4F46E5',
  pillBg: '#252C47',
  scrim: 'rgba(8, 10, 18, 0.72)',
};

export type ColorPalette = ThemePalette;

export const MIN_TOUCH_TARGET_DP = 48;
export const PRIMARY_CTA_HEIGHT_DP = 60;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const radii = {
  sm: 14,
  md: 20,
  lg: 28,
  pill: 999,
} as const;

export const motion = {
  quick: 140,
  standard: 220,
  calm: 360,
} as const;

export const fontFamilies = {
  regular: 'Nunito_500Medium',
  semibold: 'Nunito_700Bold',
  bold: 'Nunito_800ExtraBold',
  extrabold: 'Nunito_900Black',
} as const;

export const typography = {
  display: {
    fontSize: 46,
    lineHeight: 50,
    fontFamily: fontFamilies.extrabold,
    letterSpacing: -1.1,
  },
  title: {
    fontSize: 27,
    lineHeight: 32,
    fontFamily: fontFamilies.extrabold,
    letterSpacing: -0.5,
  },
  heading: {
    fontSize: 21,
    lineHeight: 27,
    fontFamily: fontFamilies.bold,
    letterSpacing: -0.2,
  },
  cta: {
    fontSize: 19,
    lineHeight: 24,
    fontFamily: fontFamilies.extrabold,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fontFamilies.regular,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fontFamilies.bold,
  },
  caption: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fontFamilies.semibold,
  },
} as const;

export interface WiggleTheme {
  scheme: ColorScheme;
  colors: ThemePalette;
  spacing: typeof spacing;
  radii: typeof radii;
  motion: typeof motion;
  typography: typeof typography;
  fonts: typeof fontFamilies;
  minTouchTarget: number;
  primaryCtaHeight: number;
}

export function getPalette(scheme: 'light' | 'dark' | null | undefined): ThemePalette {
  return scheme === 'dark' ? darkPalette : lightPalette;
}

export function getTheme(scheme: 'light' | 'dark' | null | undefined): WiggleTheme {
  const resolved: ColorScheme = scheme === 'dark' ? 'dark' : 'light';
  return {
    scheme: resolved,
    colors: getPalette(resolved),
    spacing,
    radii,
    motion,
    typography,
    fonts: fontFamilies,
    minTouchTarget: MIN_TOUCH_TARGET_DP,
    primaryCtaHeight: PRIMARY_CTA_HEIGHT_DP,
  };
}

export function useTheme(): WiggleTheme {
  const scheme = useColorScheme();
  return getTheme(scheme);
}
