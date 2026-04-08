import React, { useMemo } from "react";
import { FlatList, StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Box } from "@/components/ui/Box";
import { Screen } from "@/components/ui/Screen";
import { useBikes } from "@/hooks/data/useBikes";
import { useTheme } from "@/providers/ThemeProvider";

export default function OrdersScreen() {
  const { theme } = useTheme();
  const { bikes } = useBikes();

  // Mock: change hasOrders to true/false to simulate history
  const hasOrders = true;
  const orders = useMemo(
    () =>
      hasOrders
        ? bikes.slice(0, 3).map((bike, index) => ({
            id: `order-${index}`,
            bike,
            date: "2026-03-10",
          }))
        : [],
    [bikes, hasOrders],
  );

  return (
    <Screen scroll>
      <Box padding="lg">
        <AppText variant="heading1" style={{ marginBottom: 16 }}>
          Orders
        </AppText>

        {!hasOrders || orders.length === 0 ? (
          <Box
            padding="lg"
            radius="lg"
            backgroundColorToken="surfaceAlt"
            center
          >
            <AppText variant="body" colorToken="textSecondary">
              Orders not available yet.
            </AppText>
          </Box>
        ) : (
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.orderRow,
                  {
                    borderColor: theme.colors.borderSubtle,
                  },
                ]}
              >
                <Box flex={1}>
                  <AppText variant="subtitle">{item.bike.name}</AppText>
                  <AppText variant="caption" colorToken="textSecondary">
                    {item.date}
                  </AppText>
                </Box>
                <AppText variant="body">
                  ${item.bike.price.toFixed(2)}
                </AppText>
              </View>
            )}
          />
        )}
      </Box>
    </Screen>
  );
}

const styles = StyleSheet.create({
  orderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
});


