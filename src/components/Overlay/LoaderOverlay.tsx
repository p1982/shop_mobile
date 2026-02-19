import { ActivityIndicator, StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  visible: boolean;
};

/**
 * LoaderOverlay - A full-screen overlay component displaying a centered loading indicator.
 * @param visible - Boolean property to control the overlay's visibility.
 */
export function LoaderOverlay({ visible }: Props) {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  if (!visible) return null;

  return (
    <ThemedView
      style={[styles.overlay, { backgroundColor: themeColors.overlayBackground }]}
      pointerEvents="auto"
    >
      <ActivityIndicator size="large" color={themeColors.white} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: SizeTokens.zIndexOverlay,
  },
});
