/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#11181C",
    textSecondary: "#4A5563",
    textMuted: "#9CA3AF",
    textOnPrimary: "#FFFFFF",

    background: "#F3F4F6",
    surface: "#FFFFFF",
    surfaceAlt: "#E5E7EB",

    tint: tintColorLight,
    primary: "#0a7ea4",
    primarySoft: "#E0F2FE",
    accent: "#F97316",
    danger: "#EF4444",

    borderSubtle: "#E5E7EB",
    borderStrong: "#D1D5DB",

    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
    icon: "#687076",

    tabBarBackground: "#FFFFFF",
    tabBarBorder: "#E5E7EB",

    shadowColor: "#000000",
  },
  dark: {
    text: "#ECEDEE",
    textSecondary: "#CBD5F5",
    textMuted: "#6B7280",
    textOnPrimary: "#000000",

    background: "#020617",
    surface: "#020617",
    surfaceAlt: "#0B1120",

    tint: tintColorDark,
    primary: "#22D3EE",
    primarySoft: "#0F172A",
    accent: "#FACC15",
    danger: "#F87171",

    borderSubtle: "#1F2933",
    borderStrong: "#4B5563",

    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    icon: "#9BA1A6",

    tabBarBackground: "#020617",
    tabBarBorder: "#111827",

    shadowColor: "#000000",
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radii = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const shadows = {
  cardSoft: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  cardStrong: {
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 8,
  },
  floating: {
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.24,
    shadowRadius: 32,
    elevation: 12,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const typography = {
  heading1: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700" as const,
    letterSpacing: 0.2,
  },
  heading2: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "600" as const,
    letterSpacing: 0.15,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "500" as const,
    letterSpacing: 0.1,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
    letterSpacing: 0,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "400" as const,
    letterSpacing: 0,
  },
  badge: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "600" as const,
    letterSpacing: 0.2,
  },
  button: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "600" as const,
    letterSpacing: 0.2,
  },
};
