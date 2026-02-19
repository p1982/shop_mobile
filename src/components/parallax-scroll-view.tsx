import type { PropsWithChildren, ReactElement } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated';

import { ThemedView } from '@/components/themed-view';
import { SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = PropsWithChildren<{
  headerImage: ReactElement;
  headerBackgroundColor: { dark: string; light: string };
}>;

/**
 * ParallaxScrollView - A custom ScrollView component with a parallax header effect.
 * The header image scales and moves as the user scrolls.
 * @param headerImage - The content to display in the parallax header.
 * @param headerBackgroundColor - The background colors for light and dark themes.
 * @param children - The scrollable content below the header.
 */
export default function ParallaxScrollView({
  children,
  headerImage,
  headerBackgroundColor,
}: Props) {
  const colorScheme = useColorScheme() ?? 'light';
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollOffset(scrollRef);

  const scrollViewStyle = { flex: 1, backgroundColor: 'transparent' };
  const contentStyle = { backgroundColor: 'transparent' };

  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollOffset.value,
            [-SizeTokens.headerHeight, 0, SizeTokens.headerHeight],
            [-SizeTokens.headerHeight / 2, 0, SizeTokens.headerHeight * 0.75],
          ),
        },
        {
          scale: interpolate(
            scrollOffset.value,
            [-SizeTokens.headerHeight, 0, SizeTokens.headerHeight],
            [2, 1, 1],
          ),
        },
      ],
    };
  });

  return (
    <Animated.ScrollView
      ref={scrollRef}
      style={[styles.scrollView, scrollViewStyle]}
      scrollEventThrottle={16}
    >
      <Animated.View
        style={[
          styles.header,
          { backgroundColor: headerBackgroundColor[colorScheme] },
          headerAnimatedStyle,
        ]}
      >
        {headerImage}
      </Animated.View>
      <ThemedView style={[styles.content, contentStyle]}>{children}</ThemedView>
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {},
  header: {
    height: SizeTokens.headerHeight,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    padding: SizeTokens.xxxxl,
    gap: SizeTokens.lg,
    overflow: 'hidden',
  },
});
