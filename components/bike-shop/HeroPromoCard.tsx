import React from "react";
import { Image, StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Box } from "@/components/ui/Box";
import type { Bike } from "@/models/bike";
import { useTheme } from "@/providers/ThemeProvider";

type HeroPromoCardProps = {
  bike: Bike;
};

export function HeroPromoCard({ bike }: HeroPromoCardProps) {
  const { theme } = useTheme();

  return (
    <Box
      padding="lg"
      radius="xl"
      style={[
        styles.card,
        theme.shadows.cardStrong,
        { backgroundColor: theme.colors.primarySoft },
      ]}
      row
      marginBottom="xl"
    >
      <Box flex={1} justify="space-between">
        <AppText variant="badge" colorToken="accent">
          {bike.discountPercentage ?? 30}% Off
        </AppText>
        <AppText variant="heading2" numberOfLines={2}>
          {bike.name}
        </AppText>
        <AppText variant="body" colorToken="primary">
          Limited time special offer
        </AppText>
      </Box>
      <View style={styles.imageWrapper}>
        <Image source={bike.image} style={styles.image} resizeMode="contain" />
      </View>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
  },
  imageWrapper: {
    width: 140,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: 120,
  },
});
