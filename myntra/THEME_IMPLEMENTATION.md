# Theme Implementation

This document explains how the dark mode and theme toggle feature has been implemented in the Myntra clone application.

## Features Implemented

1. **Device Appearance Detection**: The app automatically detects the user's device theme preference on first load
2. **Manual Theme Toggle**: Users can switch between Light, Dark, and System modes
3. **Theme Persistence**: User's theme preference is saved using AsyncStorage and persists after app restarts
4. **Full UI Adaptation**: All components adapt visually to both light and dark themes

## Implementation Details

### 1. Theme Configuration (`constants/Themes.ts`)

- Defines color schemes for both light and dark themes
- Provides a function to get the current theme based on user preference or system setting
- Uses the same primary color (`#ff3f6c`) for both themes to maintain brand consistency

### 2. Theme Context (`context/ThemeContext.tsx`)

- Centralized theme management using React Context
- Uses AsyncStorage to persist user's theme preference
- Automatically detects system theme using `useColorScheme`
- Provides `themeMode`, `theme`, and `setThemeMode` to consuming components

### 3. Theme Hook (`hooks/useAppTheme.ts`)

- Simplifies access to theme context values
- Provides additional utility like `isDark` boolean for conditional rendering

### 4. Theme Toggle Component (`components/ThemeToggle.tsx`)

- UI component for users to switch between theme modes
- Cycles through Light → Dark → System → Light
- Displays current theme mode to the user

## How It Works

1. On app startup, the ThemeProvider loads the saved theme preference from AsyncStorage
2. If no preference is saved, it defaults to the system theme
3. All components can access the current theme through the `useAppTheme` hook
4. When a user changes the theme, it's immediately saved to AsyncStorage

## Usage in Components

To use the theme in any component:

```tsx
import { useAppTheme } from '@/hooks/useAppTheme';

const MyComponent = () => {
  const { theme } = useAppTheme();
  
  return (
    <View style={{ backgroundColor: theme.background }}>
      <Text style={{ color: theme.text }}>
        This text adapts to the current theme
      </Text>
    </View>
  );
};
```

## Theme Properties

The theme object provides the following properties:
- `primary`: Brand color (`#ff3f6c`)
- `background`: Main background color
- `card`: Card/background color for UI elements
- `text`: Primary text color
- `border`: Border color
- `secondaryText`: Secondary text color
- `placeholder`: Placeholder text color
- `disabled`: Disabled element color
- `success`: Success state color
- `warning`: Warning state color
- `error`: Error state color

## Testing

To test the theme implementation:
1. Launch the app and observe the default theme (based on system preference)
2. Use the theme toggle button on the home screen to switch modes
3. Close and reopen the app to verify the preference is saved
4. Change your system theme and verify the "System" mode adapts accordingly