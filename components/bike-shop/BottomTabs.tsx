import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useTheme } from "@/providers/ThemeProvider";

export function BikeShopTabs() {
  const { theme } = useTheme();
  const palette = theme.colors;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarActiveTintColor: palette.tabIconSelected,
        tabBarInactiveTintColor: palette.tabIconDefault,
        tabBarStyle: [
          styles.tabBar,
          {
            backgroundColor: palette.tabBarBackground,
            borderTopColor: "transparent",
            shadowColor: palette.shadowColor,
          },
        ],
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Bikes",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[
                styles.primaryTabIconWrapper,
                focused && [
                  styles.primaryTabIconWrapperActive,
                  {
                    borderColor: palette.primary,
                    backgroundColor: palette.primarySoft,
                    transform: [{ translateY: -14 }],
                  },
                ],
              ]}
            >
              <IconSymbol
                size={22}
                name="bicycle"
                color={focused ? palette.tabIconSelected : color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: "Map",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[
                styles.primaryTabIconWrapper,
                focused && [
                  styles.primaryTabIconWrapperActive,
                  {
                    borderColor: palette.primary,
                    backgroundColor: palette.primarySoft,
                    transform: [{ translateY: -14 }],
                  },
                ],
              ]}
            >
              <IconSymbol
                size={22}
                name="map"
                color={focused ? palette.tabIconSelected : color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[
                styles.primaryTabIconWrapper,
                focused && [
                  styles.primaryTabIconWrapperActive,
                  {
                    borderColor: palette.primary,
                    backgroundColor: palette.primarySoft,
                    transform: [{ translateY: -14 }],
                  },
                ],
              ]}
            >
              <IconSymbol
                size={22}
                name="cart"
                color={focused ? palette.tabIconSelected : color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[
                styles.primaryTabIconWrapper,
                focused && [
                  styles.primaryTabIconWrapperActive,
                  {
                    borderColor: palette.primary,
                    backgroundColor: palette.primarySoft,
                    transform: [{ translateY: -14 }],
                  },
                ],
              ]}
            >
              <IconSymbol
                size={22}
                name="person.crop.circle"
                color={focused ? palette.tabIconSelected : color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[
                styles.primaryTabIconWrapper,
                focused && [
                  styles.primaryTabIconWrapperActive,
                  {
                    borderColor: palette.primary,
                    backgroundColor: palette.primarySoft,
                    transform: [{ translateY: -14 }],
                  },
                ],
              ]}
            >
              <IconSymbol
                size={22}
                name="doc.text"
                color={focused ? palette.tabIconSelected : color}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 12,
    borderRadius: 24,
    height: 72,
    paddingHorizontal: 24,
    borderTopWidth: 0,
    shadowOpacity: 0.35,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  primaryTabIconWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
  },
  primaryTabIconWrapperActive: {
    borderWidth: 1,
  },
});
