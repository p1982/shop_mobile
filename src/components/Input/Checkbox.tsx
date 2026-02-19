import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

interface CheckboxProps {
  text: string;
  checked: boolean;
  error?: string;
  onChange: (checked: boolean) => void;
}

const Checkbox = ({ text, checked, error, onChange }: CheckboxProps) => {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  return (
    <ThemedView style={styles.wrapper}>
      <Pressable
        onPress={() => onChange(!checked)}
        style={styles.container}
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
      >
        <ThemedView
          style={[
            styles.box,
            { borderColor: themeColors.primary },
            checked && { backgroundColor: themeColors.primary },
          ]}
        >
          {checked && <Ionicons name="checkmark" size={SizeTokens.lg} color={themeColors.white} />}
        </ThemedView>
        <ThemedText style={styles.text}>{text}</ThemedText>
      </Pressable>
      {error && (
        <ThemedText style={[styles.errorText, { color: themeColors.error }]}>{error}</ThemedText>
      )}
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    paddingHorizontal: SizeTokens.lg,
    marginVertical: SizeTokens.xs,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: SizeTokens.md,
    fontWeight: '500',
    marginLeft: SizeTokens.sm,
  },
  box: {
    width: SizeTokens.xxl,
    height: SizeTokens.xxl,
    borderWidth: SizeTokens.borderWidthMedium,
    borderRadius: SizeTokens.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: SizeTokens.sm,
    marginTop: SizeTokens.xs,
    marginLeft: SizeTokens.xxl + SizeTokens.sm,
  },
});
export default Checkbox;
