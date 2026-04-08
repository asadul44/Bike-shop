import React from 'react';
import { Text, type TextProps, StyleSheet } from 'react-native';

import { useTheme } from '@/providers/ThemeProvider';

type TextVariant = 'heading1' | 'heading2' | 'subtitle' | 'body' | 'caption' | 'badge' | 'button';

type AppTextProps = TextProps & {
  variant?: TextVariant;
  colorToken?: keyof ReturnType<typeof useTheme>['theme']['colors'];
};

export function AppText({
  variant = 'body',
  colorToken = 'text',
  style,
  children,
  ...rest
}: AppTextProps) {
  const { theme } = useTheme();
  const variantStyle = theme.typography[variant];

  return (
    <Text
      style={StyleSheet.flatten([
        variantStyle,
        { color: theme.colors[colorToken] as string },
        style,
      ])}
      {...rest}>
      {children}
    </Text>
  );
}

