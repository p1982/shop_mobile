import { Text, type TextProps } from 'react-native';
import { createAnimatedComponent } from 'react-native-reanimated';

import { Typography } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

/**
 * ThemedText - A standard Text component that automatically adopts theme colors.
 * Supports various typography levels defined in the theme constants.
 * @param lightColor - Optional override for light theme color.
 * @param darkColor - Optional override for dark theme color.
 * @param type - Typography style type (title, subtitle, default, etc.).
 */
export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor(
    { light: lightColor, dark: darkColor },
    type === 'link' ? 'link' : 'text',
  );

  return (
    <Text
      style={[
        { color },
        type === 'default' ? Typography.body : undefined,
        type === 'title' ? Typography.h1 : undefined,
        type === 'defaultSemiBold'
          ? { ...Typography.body, fontFamily: Typography.button.fontFamily }
          : undefined,
        type === 'subtitle' ? Typography.subtitle : undefined,
        type === 'link' ? Typography.body : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

export const AnimatedThemedText = createAnimatedComponent(ThemedText);
