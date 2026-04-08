import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '@/providers/ThemeProvider';

type ScreenProps = {
  children: React.ReactNode;
  scroll?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function Screen({ children, scroll = false, contentContainerStyle }: ScreenProps) {
  const { theme } = useTheme();

  const backgroundStyle: StyleProp<ViewStyle> = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  if (scroll) {
    return (
      <SafeAreaView style={backgroundStyle}>
        <ScrollView
          contentContainerStyle={StyleSheet.flatten([
            styles.contentContainer,
            contentContainerStyle,
          ])}
          showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={backgroundStyle}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },
});

