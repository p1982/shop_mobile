import { ReactNode } from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, SizeTokens, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

/**
 * Input - A themed text input component with labeling and clear button support.
 * @param text - The optional label text displayed above the input.
 * @param isPassword - Whether the input should hide characters for passwords.
 * @param rightIcon - Optional React node to render on the right of the input.
 * @param clearButtonMode - Native behavior for the clear button.
 */
const Input = ({
  text,
  isPassword,
  rightIcon,
  clearButtonMode,
  ...props
}: TextInputProps & {
  text: string;
  isPassword?: boolean;
  rightIcon?: ReactNode;
  clearButtonMode?: 'never' | 'while-editing' | 'unless-editing' | 'always';
}) => {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];
  const showLabel = Boolean(text);

  return (
    <ThemedView style={[styles.container, !showLabel && styles.containerNoLabel]}>
      {showLabel && <ThemedText style={[styles.text, Typography.label]}>{text}</ThemedText>}
      <ThemedView style={styles.inputWrapper}>
        <TextInput
          secureTextEntry={isPassword}
          placeholderTextColor={themeColors.gray}
          clearButtonMode={clearButtonMode}
          style={[
            styles.input,
            Typography.body,
            {
              borderColor: themeColors.gray,
              paddingRight: rightIcon ? SizeTokens.xxxl : SizeTokens.md,
              backgroundColor: 'transparent',
            },
          ]}
          {...props}
        />
        {rightIcon && <ThemedView style={styles.iconContainer}>{rightIcon}</ThemedView>}
      </ThemedView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: SizeTokens.lg,
    paddingVertical: SizeTokens.sm,
  },
  containerNoLabel: {
    paddingVertical: 0,
    marginBottom: SizeTokens.md,
  },
  text: {
    textAlign: 'center',
    marginBottom: SizeTokens.sm,
  },
  inputWrapper: {
    position: 'relative',
    width: '100%',
  },
  input: {
    width: '100%',
    borderWidth: SizeTokens.thin,
    borderRadius: SizeTokens.md,
    paddingHorizontal: SizeTokens.md,
    paddingVertical: SizeTokens.md,
    fontSize: SizeTokens.lg,
    minHeight: SizeTokens.inputMinHeight,
  },
  iconContainer: {
    position: 'absolute',
    right: SizeTokens.md,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SizeTokens.xs,
  },
});
export default Input;
