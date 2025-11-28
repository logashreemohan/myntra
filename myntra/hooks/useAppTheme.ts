import { useTheme } from '@/context/ThemeContext';

export const useAppTheme = () => {
  const { theme, themeMode, setThemeMode } = useTheme();
  
  return {
    theme,
    themeMode,
    setThemeMode,
    isDark: themeMode === 'dark' || (themeMode === 'system' && typeof window !== 'undefined' 
      ? window.matchMedia('(prefers-color-scheme: dark)').matches 
      : false),
  };
};