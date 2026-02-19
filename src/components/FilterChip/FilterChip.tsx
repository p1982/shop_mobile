import { Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

/**
 * FilterChip - A selectable chip component for sorting and filtering.
 * @param label - The text label to display.
 * @param selected - Whether the chip is currently selected.
 * @param onPress - Callback fired when the chip is pressed.
 */
export function FilterChip({ label, selected, onPress }: FilterChipProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          paddingHorizontal: SizeTokens.md,
          paddingVertical: SizeTokens.sm,
          borderRadius: SizeTokens.lg,
          borderWidth: SizeTokens.thin,
          borderColor: selected ? colors.primary : colors.gray,
          backgroundColor: selected ? colors.primaryAlpha : 'transparent',
          opacity: pressed ? SizeTokens.opacityPressed : 1,
          minWidth: 80,
        },
      ]}
    >
      <ThemedText
        type="defaultSemiBold"
        style={{
          color: selected ? colors.primary : colors.text,
          textAlign: 'center',
        }}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}
