import React from 'react';
import {
  View,
  type ViewProps,
  type StyleProp,
  type ViewStyle,
  StyleSheet,
} from 'react-native';

import { useTheme } from '@/providers/ThemeProvider';

type SpacingKey = keyof typeof import('@/constants/theme').spacing;
type RadiiKey = keyof typeof import('@/constants/theme').radii;

type BoxProps = ViewProps & {
  padding?: SpacingKey;
  paddingHorizontal?: SpacingKey;
  paddingVertical?: SpacingKey;
  marginTop?: SpacingKey;
  marginBottom?: SpacingKey;
  marginHorizontal?: SpacingKey;
  marginVertical?: SpacingKey;
  gap?: SpacingKey;
  row?: boolean;
  center?: boolean;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
  flex?: number;
  radius?: RadiiKey;
  backgroundColorToken?: keyof ReturnType<typeof useTheme>['theme']['colors'];
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

export function Box({
  padding,
  paddingHorizontal,
  paddingVertical,
  marginTop,
  marginBottom,
  marginHorizontal,
  marginVertical,
  gap,
  row,
  center,
  align,
  justify,
  flex,
  radius,
  backgroundColorToken,
  style,
  children,
  ...rest
}: BoxProps) {
  const { theme } = useTheme();

  const s = theme.spacing;
  const r = theme.radii;

  const resolved: ViewStyle = {
    ...(row ? { flexDirection: 'row' } : null),
    ...(flex != null ? { flex } : null),
    ...(center ? { alignItems: 'center', justifyContent: 'center' } : null),
    ...(align ? { alignItems: align } : null),
    ...(justify ? { justifyContent: justify } : null),
    ...(padding ? { padding: s[padding] } : null),
    ...(paddingHorizontal ? { paddingHorizontal: s[paddingHorizontal] } : null),
    ...(paddingVertical ? { paddingVertical: s[paddingVertical] } : null),
    ...(marginTop ? { marginTop: s[marginTop] } : null),
    ...(marginBottom ? { marginBottom: s[marginBottom] } : null),
    ...(marginHorizontal ? { marginHorizontal: s[marginHorizontal] } : null),
    ...(marginVertical ? { marginVertical: s[marginVertical] } : null),
    ...(gap ? { gap: s[gap] } : null),
    ...(radius ? { borderRadius: r[radius] } : null),
    ...(backgroundColorToken
      ? { backgroundColor: theme.colors[backgroundColorToken] as string }
      : null),
  };

  return <View style={StyleSheet.flatten([resolved, style])} {...rest}>{children}</View>;
}

