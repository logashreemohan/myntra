import * as React from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';
import { ThemeMode, getTheme, DEFAULT_THEME_MODE } from '@/constants/Themes';

type ThemeContextType = {
  themeMode: ThemeMode;
  theme: ReturnType<typeof getTheme>;
  setThemeMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemTheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>(DEFAULT_THEME_MODE);
  const [theme, setTheme] = useState(getTheme(DEFAULT_THEME_MODE));

  // Load saved theme preference on app start
  useEffect(() => {
    loadThemePreference();
  }, []);

  // Update theme when themeMode or system theme changes
  useEffect(() => {
    const newTheme = getTheme(themeMode);
    setTheme(newTheme);
  }, [themeMode, systemTheme]);

  const loadThemePreference = async () => {
    try {
      const savedThemeMode = await AsyncStorage.getItem('themeMode');
      if (savedThemeMode && (savedThemeMode === 'light' || savedThemeMode === 'dark' || savedThemeMode === 'system')) {
        setThemeMode(savedThemeMode as ThemeMode);
      } else {
        // If no saved preference, use system theme
        setThemeMode(DEFAULT_THEME_MODE);
      }
    } catch (error) {
      console.error('Failed to load theme preference:', error);
      setThemeMode(DEFAULT_THEME_MODE);
    }
  };

  const updateThemeMode = async (mode: ThemeMode) => {
    try {
      setThemeMode(mode);
      await AsyncStorage.setItem('themeMode', mode);
    } catch (error) {
      console.error('Failed to save theme preference:', error);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        theme,
        setThemeMode: updateThemeMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};