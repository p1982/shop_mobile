import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';

import { SizeTokens } from '@/constants/theme';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'square.grid.2x2.fill': 'grid-view',
  'gearshape.fill': 'settings',
  'person.fill': 'person',
  'person.badge.plus.fill': 'person-add',
} as IconMapping;

/**
 * IconSymbol - A cross-platform icon component.
 * On Android/Web, it maps SF Symbol names to MaterialIcons.
 * @param name - The SF Symbol name (mapped to MaterialIcons).
 * @param size - The size of the icon.
 * @param color - The color of the icon.
 * @param style - Optional text styles.
 * @param weight - Symbol weight (platform specific).
 */
export function IconSymbol({
  name,
  size = SizeTokens.xxl,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
