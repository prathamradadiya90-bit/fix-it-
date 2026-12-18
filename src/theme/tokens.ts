export interface ThemePalette {
  isDark: boolean;
  background: string;
  surface: string;
  surfaceAlt: string;
  textPrimary: string;
  textSecondary: string;
  outline: string;
  border: string;
  primary: string;
  secondary: string;
  accentAmber: string;
  accentBlue: string;
  success: string;
  warning: string;
  danger: string;
  cardShadow: string;
}

export const LIGHT_THEME: ThemePalette = {
  isDark: false,
  background: '#FFF9F0',
  surface: '#FFFFFF',
  surfaceAlt: '#F7EFE2',
  textPrimary: '#23202A',
  textSecondary: '#655E72',
  outline: '#23202A',
  border: '#E5DAC8',
  primary: '#FF7A59',
  secondary: '#3B9B96',
  accentAmber: '#F4A236',
  accentBlue: '#5B7CFA',
  success: '#4D8B55',
  warning: '#E09F3E',
  danger: '#D64550',
  cardShadow: 'rgba(35, 32, 42, 0.08)',
};

export const DARK_THEME: ThemePalette = {
  isDark: true,
  background: '#1C1B22',
  surface: '#26242F',
  surfaceAlt: '#312E3D',
  textPrimary: '#FAF6F0',
  textSecondary: '#BEB8CA',
  outline: '#3A3647',
  border: '#3D394A',
  primary: '#FF8A6B',
  secondary: '#49B5AF',
  accentAmber: '#F7B34D',
  accentBlue: '#708EFF',
  success: '#63A86C',
  warning: '#E9AE4E',
  danger: '#E85D75',
  cardShadow: 'rgba(0, 0, 0, 0.25)',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
} as const;

export const RADII = {
  sm: 10,
  md: 14,
  lg: 20,
  pill: 999,
} as const;
