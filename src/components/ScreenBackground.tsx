import React from 'react';
import { ImageBackground, StyleSheet, useColorScheme } from 'react-native';
import { ThemedView } from '@/components/themed-view';

interface ScreenBackgroundProps {
  children: React.ReactNode;
}

/**
 * ScreenBackground - A root-level component providing a themed background image for screens.
 * Automatically switches the background source based on the current color scheme.
 * @param children - The content to be rendered on top of the background.
 */
const ScreenBackground = ({ children }: ScreenBackgroundProps) => {
  const colorScheme = useColorScheme() ?? 'light';

  const source =
    colorScheme === 'dark'
      ? require('../../assets/images/bg-dark.png')
      : require('../../assets/images/bg.png');

  return (
    <ImageBackground source={source} style={styles.background} resizeMode="cover">
      <ThemedView style={styles.container}>{children}</ThemedView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
});

export default ScreenBackground;
