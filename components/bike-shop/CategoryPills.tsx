import React from "react";
import { Pressable, StyleSheet } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Box } from "@/components/ui/Box";
import { IconSymbol } from "@/components/ui/icon-symbol";
import type { BikeCategory } from "@/models/bike";
import { useTheme } from "@/providers/ThemeProvider";

type CategoryPillsProps = {
  categories: BikeCategory[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function CategoryPills({
  categories,
  selectedId,
  onSelect,
}: CategoryPillsProps) {
  const { theme } = useTheme();

  return (
    <Box row marginBottom="lg" style={styles.row}>
      {categories.map((category) => {
        const isActive = category.id === selectedId;
        return (
          <Pressable
            key={category.id}
            onPress={() => onSelect(category.id)}
            style={[
              styles.chip,
              {
                backgroundColor: isActive
                  ? theme.colors.primarySoft
                  : theme.colors.surfaceAlt,
                borderColor: isActive
                  ? theme.colors.primary
                  : theme.colors.borderSubtle,
              },
            ]}
          >
            <Box row align="center" gap="xs">
              {category.icon ? (
                <IconSymbol
                  name={category.icon as any}
                  size={14}
                  color={
                    isActive ? theme.colors.primary : theme.colors.textSecondary
                  }
                />
              ) : null}
              <AppText
                variant="caption"
                colorToken={isActive ? "primary" : "textSecondary"}
              >
                {category.label}
              </AppText>
            </Box>
          </Pressable>
        );
      })}
    </Box>
  );
}

const styles = StyleSheet.create({
  row: {
    flexWrap: "wrap",
    columnGap: 8,
    rowGap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
});
