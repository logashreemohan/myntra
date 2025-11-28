import { Appearance } from 'react-native';

// Define theme types
export type ThemeMode = 'light' | 'dark' | 'system';

// Define color schemes for both themes
export const lightTheme = {
  primary: '#ff3f6c',
  background: '#ffffff',
  card: '#ffffff',
  text: '#3e3e3e',
  border: '#f0f0f0',
  notification: '#ff3f6c',
  // Additional colors for UI elements
  secondaryText: '#666666',
  placeholder: '#999999',
  disabled: '#cccccc',
  success: '#4caf50',
  warning: '#ff9800',
  error: '#f44336',
};

export const darkTheme = {
  primary: '#ff3f6c',
  background: '#121212',
  card: '#1e1e1e',
  text: '#ffffff',
  border: '#2a2a2a',
  notification: '#ff3f6c',
  // Additional colors for UI elements
  secondaryText: '#aaaaaa',
  placeholder: '#777777',
  disabled: '#555555',
  success: '#4caf50',
  warning: '#ff9800',
  error: '#f44336',
};

// Get the current theme based on user preference or system setting
export const getTheme = (themeMode: ThemeMode) => {
  if (themeMode === 'system') {
    return Appearance.getColorScheme() === 'dark' ? darkTheme : lightTheme;
  }
  return themeMode === 'dark' ? darkTheme : lightTheme;
};

// Default theme mode
export const DEFAULT_THEME_MODE: ThemeMode = 'system';