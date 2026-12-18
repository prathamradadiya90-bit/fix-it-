import { useColorScheme } from 'react-native';
import { useSettingsStore } from '@/store/useSettingsStore';
import { DARK_THEME, LIGHT_THEME, ThemePalette } from './tokens';

export function useAppTheme(): ThemePalette {
  const systemScheme = useColorScheme();
  const darkMode = useSettingsStore((s) => s.darkMode);

  if (darkMode === 'dark') return DARK_THEME;
  if (darkMode === 'light') return LIGHT_THEME;
  return systemScheme === 'dark' ? DARK_THEME : LIGHT_THEME;
}
