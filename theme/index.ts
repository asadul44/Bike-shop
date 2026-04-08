import type { ColorSchemeName } from 'react-native';

import { Colors, Fonts, radii, shadows, spacing, typography } from '@/constants/theme';

export type Theme = {
  colors: typeof Colors.light;
  spacing: typeof spacing;
  radii: typeof radii;
  shadows: typeof shadows;
  typography: typeof typography;
  fonts: typeof Fonts;
};

export const lightTheme: Theme = {
  colors: Colors.light,
  spacing,
  radii,
  shadows,
  typography,
  fonts: Fonts,
};

export const darkTheme: Theme = {
  colors: Colors.dark,
  spacing,
  radii,
  shadows,
  typography,
  fonts: Fonts,
};

export type ThemeMode = Exclude<ColorSchemeName, null | undefined> | 'system';

