import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { SizeTokens, Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFavoritesStore } from '@/store/favorites/favorites.store';
import { AntDesign } from '@expo/vector-icons';

interface FavoriteButtonProps {
  productId: number;
  size?: number;
  onToggle?: (isFavorite: boolean) => void;
  style?: ViewStyle;
  variant?: 'icon' | 'button';
}

/**
 * FavoriteButton - A button to toggle the favorite status of a product.
 * @param productId - The unique ID of the product.
 * @param size - The size of the heart icon.
 * @param onToggle - Optional callback fired after a successful toggle.
 * @param variant - The visual style variant ('icon' or 'button' with background).
 */
export const FavoriteButton = ({
  productId,
  size = SizeTokens.xxl,
  onToggle,
  style,
  variant = 'icon',
}: FavoriteButtonProps) => {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const isFav = useFavoritesStore((state) => state.favoriteIds.includes(productId));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const handlePress = async () => {
    try {
      const newIsFavorite = await toggleFavorite(productId);
      onToggle?.(newIsFavorite);
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  const buttonStyle = variant === 'button' ? styles.button : styles.iconContainer;
  const iconColor = isFav ? themeColors.error : themeColors.text;
  const inactiveIconColor = variant === 'button' && !isFav ? themeColors.white : iconColor;
  const finalIconColor = isFav ? themeColors.error : inactiveIconColor;

  return (
    <Pressable
      style={({ pressed }) => [
        buttonStyle,
        variant === 'button' && { backgroundColor: themeColors.overlayBackground },
        style,
        pressed && styles.pressed,
      ]}
      onPress={handlePress}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      {isFav && <AntDesign name="heart" size={size} color={finalIconColor} style={styles.icon} />}
      {!isFav && (
        <AntDesign
          name="heart"
          size={size}
          color={finalIconColor}
          style={[styles.icon, variant === 'button' && styles.iconInactive]}
        />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: SizeTokens.xs,
  },
  button: {
    width: SizeTokens.xxxxl,
    height: SizeTokens.xxxxl,
    borderRadius: SizeTokens.xxxxl / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: SizeTokens.opacityPressed,
  },
  icon: {},
  iconInactive: {
    opacity: 0.7,
  },
});
