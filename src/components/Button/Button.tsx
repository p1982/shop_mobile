import { Colors, SizeTokens } from '@/constants/theme';
import {
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  TextStyle,
  ViewStyle,
  useColorScheme,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';

interface ButtonProps extends PressableProps {
  text: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

/**
 * Button - A reusable button component with various style variants.
 * @param text - The text to display on the button.
 * @param variant - The style variant (primary, secondary, or outline).
 * @param style - Optional custom styles for the button container.
 */
const Button = ({ text, variant = 'primary', style, ...props }: ButtonProps) => {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const getButtonStyles = (pressed: boolean): StyleProp<ViewStyle> => [
    styles.button,
    variant === 'primary' && { backgroundColor: themeColors.primary },
    variant === 'secondary' && { backgroundColor: themeColors.gray },
    variant === 'outline' && { borderWidth: SizeTokens.thin, borderColor: themeColors.primary },
    pressed && styles.pressed,
    style as ViewStyle,
  ];

  const textStyles: StyleProp<TextStyle> = [
    styles.text,
    variant === 'primary' && { color: themeColors.white },
    variant === 'secondary' && { color: themeColors.text },
    variant === 'outline' && { color: themeColors.primary },
  ];

  return (
    <Pressable style={({ pressed }) => getButtonStyles(pressed)} {...props}>
      <ThemedText style={textStyles}>{text}</ThemedText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: SizeTokens.md,
    paddingHorizontal: SizeTokens.lg,
    borderRadius: SizeTokens.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: SizeTokens.buttonMinWidth,
  },
  text: {
    textAlign: 'center',
  },
  pressed: {
    opacity: SizeTokens.opacityPressed,
  },
});

export default Button;
