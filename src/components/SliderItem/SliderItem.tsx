import { StyleSheet, Pressable, Image, View, ViewStyle, Dimensions } from 'react-native';

import { FavoriteButton } from '@/components/FavoriteButton';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { ProductEntity } from '@/api/types';
import { getAbsoluteImageUrl } from '@/utils/url';

const { width: windowWidth, height: windowHeight } = Dimensions.get('window');
export const SLIDER_ITEM_WIDTH = windowWidth * 0.85;
export const SLIDER_ITEM_HEIGHT = windowHeight * 0.55;
export const SLIDER_GAP = SizeTokens.md;
export const SLIDER_ITEM_LAYOUT = SLIDER_ITEM_WIDTH + SLIDER_GAP;

export interface SliderItemProps {
  item: ProductEntity;
  onPress: () => void;
  style?: ViewStyle;
}

/**
 * SliderItem - A large carousel item used in the hero section of the Home screen.
 * Displays a product image and a favorite toggle button.
 * @param item - The ProductEntity to display.
 * @param onPress - Callback when the slider item is pressed.
 * @param style - Optional custom styles for the container.
 */
export function SliderItem({ item, onPress, style }: SliderItemProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const imageUri = getAbsoluteImageUrl(item.imageUrl);
  const placeholderStyle = { backgroundColor: colors.gray };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.sliderItem, pressed && styles.sliderItemPressed, style]}
    >
      <View style={styles.sliderItemContainer}>
        {imageUri && (
          <Image source={{ uri: imageUri }} style={styles.sliderImage} resizeMode="cover" />
        )}
        {!imageUri && <View style={[styles.sliderImagePlaceholder, placeholderStyle]} />}
        <View style={styles.heartContainer}>
          <FavoriteButton
            productId={item.id}
            size={SizeTokens.xxl}
            variant="icon"
            style={styles.favoriteButton}
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sliderItemContainer: {
    width: SLIDER_ITEM_WIDTH,
    height: SLIDER_ITEM_HEIGHT,
    borderRadius: SizeTokens.sm,
    overflow: 'hidden',
  },
  sliderItem: {
    width: SLIDER_ITEM_WIDTH,
    height: SLIDER_ITEM_HEIGHT,
  },
  sliderItemPressed: {
    opacity: SizeTokens.opacityPressed,
  },
  sliderImage: {
    width: SLIDER_ITEM_WIDTH,
    height: SLIDER_ITEM_HEIGHT,
    borderRadius: SizeTokens.sm,
  },
  sliderImagePlaceholder: {
    width: SLIDER_ITEM_WIDTH,
    height: SLIDER_ITEM_HEIGHT,
    borderRadius: SizeTokens.sm,
  },
  heartContainer: {
    position: 'absolute',
    top: SizeTokens.md,
    right: SizeTokens.md,
    zIndex: 1,
  },
  favoriteButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: SizeTokens.lg,
    padding: SizeTokens.xs,
  },
});
