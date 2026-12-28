export interface ColorPalette {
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
}

export const lightPalette: ColorPalette = {
  background: '#FAF6EE',
  surface: '#FFFFFF',
  surfaceMuted: '#F1EADF',
  ink: '#1B2422',
  mutedInk: '#4A5A56',
  teal: '#1B6E68',
  tealInk: '#FFFFFF',
  amber: '#A85B0E',
  amberInk: '#FFFFFF',
  sage: '#266A49',
  border: '#DDD3C2',
};

export const darkPalette: ColorPalette = {
  background: '#131A18',
  surface: '#1C2623',
  surfaceMuted: '#24312D',
  ink: '#F4EFE5',
  mutedInk: '#BAC6C2',
  teal: '#6AC4BC',
  tealInk: '#0D1514',
  amber: '#E7A354',
  amberInk: '#1A1207',
  sage: '#7CC69E',
  border: '#31403C',
};

export const MIN_TOUCH_TARGET_DP = 48;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

export function getPalette(scheme: 'light' | 'dark' | null | undefined): ColorPalette {
  return scheme === 'dark' ? darkPalette : lightPalette;
}
