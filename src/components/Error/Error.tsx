import { StyleSheet } from 'react-native';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

interface ErrorProps {
  message: string | null | undefined;
}

/**
 * Error - A simpleInline component to display error messages.
 * @param message - The error message to display. Renders null if message is empty.
 */
export const Error = ({ message }: ErrorProps) => {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  if (!message) {
    return null;
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={[styles.text, { color: themeColors.error }]}>{message}</ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SizeTokens.lg,
    paddingBottom: SizeTokens.xs,
    marginTop: -SizeTokens.xs,
  },
  text: {
    fontSize: SizeTokens.md,
    fontStyle: 'italic',
  },
});
