import React, { useMemo } from "react";
import { FlatList, StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Box } from "@/components/ui/Box";
import { Screen } from "@/components/ui/Screen";
import { useBikes } from "@/hooks/data/useBikes";
import { useTheme } from "@/providers/ThemeProvider";

export default function CartScreen() {
  const { theme } = useTheme();
  const { bikes } = useBikes();

  // Simple static cart: first two bikes
  const cartItems = useMemo(() => bikes.slice(0, 2), [bikes]);
  const total = cartItems.reduce((sum, bike) => sum + bike.price, 0);

  return (
    <Screen scroll>
      <Box padding="lg">
        <AppText variant="heading1" style={{ marginBottom: 16 }}>
          Cart
        </AppText>

        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemRow,
                {
                  borderColor: theme.colors.borderSubtle,
                },
              ]}
            >
              <Box flex={1}>
                <AppText variant="subtitle">{item.name}</AppText>
                <AppText variant="caption" colorToken="textSecondary">
                  {item.brand}
                </AppText>
              </Box>
              <AppText variant="body">
                ${item.price.toFixed(2)}
              </AppText>
            </View>
          )}
        />

        <Box
          marginTop="xl"
          padding="lg"
          radius="lg"
          backgroundColorToken="surfaceAlt"
        >
          <Box row justify="space-between" marginBottom="sm">
            <AppText variant="subtitle">Total</AppText>
            <AppText variant="subtitle">
              ${total.toFixed(2)}
            </AppText>
          </Box>
          <AppText variant="caption" colorToken="textSecondary">
            This is a static cart summary using mock bike data.
          </AppText>
        </Box>
      </Box>
    </Screen>
  );
}

const styles = StyleSheet.create({
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
});


