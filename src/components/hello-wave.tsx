import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { SizeTokens } from '@/constants/theme';

/**
 * HelloWave - A simple animated waving hand emoji component using React Native Reanimated.
 */
export function HelloWave() {
  const animatedStyle = {
    fontSize: SizeTokens.xxxl,
    lineHeight: SizeTokens.xxxxl,
    marginTop: -SizeTokens.xsm,
    animationName: {
      '50%': { transform: [{ rotate: '25deg' }] },
    },
    animationIterationCount: 4,
    animationDuration: '300ms',
  };

  return <Animated.Text style={[styles.text, animatedStyle]}>👋</Animated.Text>;
}

const styles = StyleSheet.create({
  text: {},
});
