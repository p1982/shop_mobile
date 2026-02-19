import { useEffect } from 'react';
import { StyleSheet, ScrollView, Image, RefreshControl, Alert } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { LoaderOverlay } from '@/components/Overlay/LoaderOverlay';
import { FavoriteButton } from '@/components/FavoriteButton';
import Button from '@/components/Button/Button';
import { useProductDetailStore } from '@/store/product/product-detail.store';
import { useTranslation } from '@/localization/useTranslation';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { MainTabsParamList } from '@/navigation/types';
import { getAbsoluteImageUrl } from '@/utils/url';

type ProductDetailRouteProp = RouteProp<MainTabsParamList, 'ProductDetail'>;

/**
 * ProductDetailScreen - Provides comprehensive information about a single product. / Надає вичерпну інформацію про один товар.
 * Displays title, price, description, and images, and allows adding to favorites or cart. / Відображає назву, ціну, опис та зображення, а також дозволяє додавати до обраного або кошика.
 */
export default function ProductDetailScreen() {
  const route = useRoute<ProductDetailRouteProp>();
  const { productId } = route.params;
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const paddingTop = insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.md;

  const product = useProductDetailStore((state) => state.product);
  const isLoading = useProductDetailStore((state) => state.isLoading);
  const error = useProductDetailStore((state) => state.error);
  const fetchProduct = useProductDetailStore((state) => state.fetchProduct);
  const reset = useProductDetailStore((state) => state.reset);

  useEffect(() => {
    fetchProduct(productId, t);
    return () => reset();
  }, [productId, t, fetchProduct, reset]);

  const onRefresh = () => {
    fetchProduct(productId, t);
  };

  const handleAddToCart = () => {
    Alert.alert(t('productDetail.addedToCart'));
  };

  const imageUri = product ? getAbsoluteImageUrl(product.imageUrl) : undefined;

  if (__DEV__ && product) {
    console.warn('[ProductDetailScreen] Image processing:', {
      productImageUrl: product.imageUrl,
      imageUri,
    });
  }

  const errorTextStyle = { color: colors.error };
  const imagePlaceholderStyle = { backgroundColor: colors.gray };
  const favoriteButtonStyle = {
    position: 'absolute' as const,
    top: SizeTokens.md,
    right: SizeTokens.md,
    backgroundColor: colors.overlayBackground,
  };
  const footerStyle = {
    paddingTop: SizeTokens.lg,
    paddingBottom: insets.bottom + SizeTokens.md,
  };

  return (
    <ThemedView style={[styles.container, { paddingTop }]}>
      <LoaderOverlay visible={isLoading} />
      {error && (
        <ThemedView style={styles.errorContainer}>
          <ThemedText type="title" style={errorTextStyle}>
            {t('productDetail.error')}: {error}
          </ThemedText>
        </ThemedView>
      )}
      {!!product && !error && (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh} />}
        >
          <ThemedView style={styles.imageContainer}>
            {imageUri && (
              <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
            )}
            {!imageUri && <ThemedView style={[styles.imagePlaceholder, imagePlaceholderStyle]} />}
            <FavoriteButton
              productId={product.id}
              size={SizeTokens.xxl}
              variant="button"
              style={favoriteButtonStyle}
            />
          </ThemedView>
          <ThemedText type="title" style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {product.title}
          </ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.price}>
            {t('products.priceWithCurrency', { price: product.price })}
          </ThemedText>
          {product.description && (
            <ThemedText style={styles.description}>{product.description}</ThemedText>
          )}
        </ScrollView>
      )}
      {!!product && (
        <ThemedView style={[styles.footer, footerStyle]}>
          <Button
            text={t('productDetail.addToCart')}
            onPress={handleAddToCart}
            style={styles.cartButton}
          />
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SizeTokens.lg,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: SizeTokens.xl,
    paddingTop: SizeTokens.md,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: SizeTokens.lg,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: SizeTokens.sm,
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: SizeTokens.sm,
  },
  title: {
    marginBottom: SizeTokens.sm,
  },
  price: {
    marginBottom: SizeTokens.lg,
  },
  description: {
    lineHeight: SizeTokens.xxl,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    paddingHorizontal: SizeTokens.lg,
  },
  cartButton: {
    width: '100%',
  },
});
