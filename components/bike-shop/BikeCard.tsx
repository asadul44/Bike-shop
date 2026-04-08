import React from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { IconSymbol } from "@/components/ui/icon-symbol";
import type { Bike } from "@/models/bike";
import { useTheme } from "@/providers/ThemeProvider";

type BikeCardProps = {
  bike: Bike;
  categoryLabel: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export function BikeCard({
  bike,
  categoryLabel,
  isFavorite,
  onToggleFavorite,
}: BikeCardProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      style={[
        styles.card,
        theme.shadows.cardStrong,
        { backgroundColor: theme.colors.surfaceAlt },
      ]}
    >
      <View style={styles.imageWrapper}>
        <Image source={bike.image} style={styles.image} resizeMode="contain" />
        <Pressable onPress={onToggleFavorite} style={styles.heartButton}>
          <IconSymbol
            name={isFavorite ? "heart.fill" : "heart"}
            size={18}
            color={isFavorite ? theme.colors.accent : theme.colors.textMuted}
          />
        </Pressable>
      </View>

      <AppText variant="caption" colorToken="textSecondary" numberOfLines={1}>
        {categoryLabel}
      </AppText>
      <AppText
        variant="subtitle"
        numberOfLines={2}
        style={{ textTransform: "uppercase" }}
      >
        {bike.name}
      </AppText>
      <AppText variant="body" colorToken="textSecondary">
        ${bike.price.toFixed(2)}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    borderRadius: 24,
    padding: 16,
    height: 220,
  },
  imageWrapper: {
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 110,
  },
  heartButton: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 28,
    height: 28,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
});
