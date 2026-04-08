import React from "react";
import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Box } from "@/components/ui/Box";
import { Screen } from "@/components/ui/Screen";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useTheme } from "@/providers/ThemeProvider";

export default function MapScreen() {
  const { theme } = useTheme();

  return (
    <Screen scroll={false}>
      <Box padding="lg">
        <AppText variant="heading1" style={{ marginBottom: 16 }}>
          Store map
        </AppText>

        <View
          style={[
            styles.mapCard,
            theme.shadows.cardStrong,
            { backgroundColor: theme.colors.surfaceAlt },
          ]}
        >
          <IconSymbol name="map" size={48} color={theme.colors.primary} />
          <AppText
            variant="body"
            colorToken="textSecondary"
            style={{ marginTop: 12 }}
          >
            Static map placeholder. Integrate real map here later.
          </AppText>
        </View>
      </Box>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mapCard: {
    borderRadius: 24,
    paddingVertical: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
