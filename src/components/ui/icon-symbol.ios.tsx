import { SymbolView, SymbolViewProps, SymbolWeight } from 'expo-symbols';

import { SizeTokens } from '@/constants/theme';
import { StyleProp, ViewStyle } from 'react-native';

/**
 * IconSymbol - A native SF Symbol component for iOS.
 * @param name - The native SF Symbol name.
 * @param size - The size of the symbol.
 * @param color - The tint color.
 * @param style - Optional view styles.
 * @param weight - Symbol weight.
 */
export function IconSymbol({
  name,
  size = SizeTokens.xxl,
  color,
  style,
  weight = 'regular',
}: {
  name: SymbolViewProps['name'];
  size?: number;
  color: string;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
}) {
  return (
    <SymbolView
      weight={weight}
      tintColor={color}
      resizeMode="scaleAspectFit"
      name={name}
      style={[
        {
          width: size,
          height: size,
        },
        style,
      ]}
    />
  );
}
