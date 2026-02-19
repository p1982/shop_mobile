import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet, Pressable } from 'react-native';
import { useApiErrorStore } from '@/store/error/apiError.store';
import { Colors, SizeTokens, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useEffect, useRef } from 'react';

const AUTO_HIDE_DELAY = 4000;

/**
 * ApiErrorToast - A global toast component to display API errors.
 * It automatically listens to the apiErrorStore and shows the message if present.
 * The toast disappears after a set delay or on manual close.
 */
export function ApiErrorToast() {
  const message = useApiErrorStore((s) => s.message);
  const clearError = useApiErrorStore((s) => s.clearError);
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (message) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        clearError();
      }, AUTO_HIDE_DELAY);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [message, clearError]);

  if (!message) return null;

  const containerBackgroundColor = colorScheme === 'light' ? '#FFFFFF' : '#2E2D3D';
  const textColor = colorScheme === 'light' ? '#11181C' : '#ECEDEE';

  return (
    <ThemedView
      lightColor="transparent"
      darkColor="transparent"
      style={[
        styles.wrapper,
        {
          paddingBottom: Math.max(insets.bottom, SizeTokens.sm),
        },
      ]}
    >
      <Pressable
        onPress={clearError}
        style={[
          styles.container,
          {
            backgroundColor: containerBackgroundColor,
            borderTopWidth: 2,
            borderTopColor: colors.error,
          },
        ]}
      >
        <ThemedView lightColor="transparent" darkColor="transparent" style={styles.iconWrap}>
          <MaterialIcons name="error-outline" size={SizeTokens.xxl} color={colors.error} />
        </ThemedView>
        <ThemedText style={[styles.text, { color: textColor }]} numberOfLines={3}>
          {message}
        </ThemedText>
        <Pressable
          onPress={clearError}
          style={({ pressed }) => [styles.close, pressed && styles.closePressed]}
          hitSlop={SizeTokens.sm}
        >
          <MaterialIcons name="close" size={SizeTokens.xl} color={textColor} />
        </Pressable>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10000,
    elevation: 10,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SizeTokens.lg,
    paddingVertical: SizeTokens.md,
    gap: SizeTokens.sm,
    minHeight: 56,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    ...Typography.bodySmall,
  },
  close: {
    padding: SizeTokens.xs,
  },
  closePressed: {
    opacity: 0.7,
  },
});
