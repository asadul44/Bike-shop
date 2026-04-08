import React, { createContext, useContext, useMemo, useState } from "react";
import type { ColorSchemeName } from "react-native";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { darkTheme, lightTheme, type Theme, type ThemeMode } from "@/theme";

type ThemeContextValue = {
  theme: Theme;
  colorScheme: Exclude<ColorSchemeName, null | undefined>;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

type ThemeProviderProps = {
  children: React.ReactNode;
};

export function AppThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme() ?? "dark";
  const [mode, setMode] = useState<ThemeMode>("dark");

  const colorScheme: Exclude<ColorSchemeName, null | undefined> =
    mode === "system" ? systemColorScheme : mode;

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: colorScheme === "dark" ? darkTheme : lightTheme,
      colorScheme,
      mode,
      setMode,
    }),
    [colorScheme, mode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within AppThemeProvider");
  }
  return ctx;
}
