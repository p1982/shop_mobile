import { View, type ViewProps } from 'react-native';
import { createAnimatedComponent } from 'react-native-reanimated';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

/**
 * ThemedView - A standard View component that automatically adopts theme colors.
 * @param lightColor - Optional override for light theme background color.
 * @param darkColor - Optional override for dark theme background color.
 */
export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const backgroundColor = lightColor || darkColor || undefined;

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}

export const AnimatedThemedView = createAnimatedComponent(ThemedView);
