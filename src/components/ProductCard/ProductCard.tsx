import { StyleSheet, Pressable, Image } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FavoriteButton } from '@/components/FavoriteButton';
import { useTranslation } from '@/localization/useTranslation';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { ProductEntity } from '@/api/types';
import { getAbsoluteImageUrl } from '@/utils/url';

export interface ProductCardProps {
  item: ProductEntity;
  onPress: () => void;
}

/**
 * ProductCard - A pressable card component for displaying product summaries in a grid or list.
 * @param item - The ProductEntity containing all product information.
 * @param onPress - Callback fired when the card is pressed.
 */
export function ProductCard({ item, onPress }: ProductCardProps) {
  const { t } = useTranslation();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const imageUri = getAbsoluteImageUrl(item.imageUrl);

  const cardStyle = { backgroundColor: colors.primaryAlpha };
  const cardImagePlaceholderStyle = { backgroundColor: colors.gray };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, cardStyle, pressed && styles.cardPressed]}
    >
      <ThemedView style={styles.favoriteIconContainer}>
        <FavoriteButton productId={item.id} size={SizeTokens.xl} variant="icon" />
      </ThemedView>
      {imageUri && <Image source={{ uri: imageUri }} style={styles.cardImage} resizeMode="cover" />}
      {!imageUri && <ThemedView style={[styles.cardImagePlaceholder, cardImagePlaceholderStyle]} />}
      <ThemedText type="defaultSemiBold" numberOfLines={1} style={styles.cardTitle}>
        {item.title}
      </ThemedText>
      <ThemedText style={[styles.cardPrice, { color: colors.primary }]}>
        {t('products.priceWithCurrency', { price: item.price })}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: SizeTokens.sm,
    overflow: 'hidden',
    position: 'relative',
  },
  cardPressed: {
    opacity: SizeTokens.opacityPressed,
  },
  favoriteIconContainer: {
    position: 'absolute',
    top: SizeTokens.sm,
    right: SizeTokens.sm,
    zIndex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: SizeTokens.md,
    padding: SizeTokens.xs,
  },
  cardImage: {
    width: '100%',
    aspectRatio: 1,
  },
  cardImagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
  },
  cardTitle: {
    padding: SizeTokens.sm,
  },
  cardPrice: {
    paddingHorizontal: SizeTokens.sm,
    paddingBottom: SizeTokens.sm,
  },
});
