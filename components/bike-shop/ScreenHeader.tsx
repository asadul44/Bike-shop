import React from "react";
import { Pressable, StyleSheet, ViewStyle } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Box } from "@/components/ui/Box";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useTheme } from "@/providers/ThemeProvider";

type ScreenHeaderProps = {
  title: string;
  onPressSearch?: () => void;
  containerStyle?: ViewStyle;
};

export function ScreenHeader({
  title,
  onPressSearch,
  containerStyle,
}: ScreenHeaderProps) {
  const { theme } = useTheme();

  return (
    <Box
      row
      align="center"
      justify="space-between"
      marginBottom="lg"
      style={containerStyle}
    >
      <Box>
        <AppText variant="heading1">{title}</AppText>
      </Box>
      <Pressable
        onPress={onPressSearch}
        style={[
          styles.searchButton,
          theme.shadows.floating,
          { backgroundColor: theme.colors.primarySoft },
        ]}
      >
        <IconSymbol
          name="magnifyingglass"
          size={18}
          color={theme.colors.primary}
        />
      </Pressable>
    </Box>
  );
}

const styles = StyleSheet.create({
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
});
