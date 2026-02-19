import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { LoaderOverlay } from '@/components/Overlay/LoaderOverlay';
import { ProductList } from '@/components/ProductList';
import { useFavoritesStore } from '@/store/favorites/favorites.store';
import { useTranslation } from '@/localization/useTranslation';
import type { MainTabsParamList } from '@/navigation/types';
import { SizeTokens } from '@/constants/theme';

/**
 * FavoritesScreen - Lists all products marked as favorites by the user. / Виводить список усіх товарів, позначених користувачем як обрані.
 * Provides quick access to preferred items and allows navigation to their details. / Забезпечує швидкий доступ до бажаних товарів та дозволяє переходити до їх деталей.
 */
export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<MainTabsParamList>>();
  const { t } = useTranslation();
  const paddingTop = insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.md;

  const { favoritesById, favoriteIds, isLoading, fetchFavorites } = useFavoritesStore();
  const favorites = favoriteIds.map((id) => favoritesById[id]).filter(Boolean);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  const onRefresh = () => {
    fetchFavorites();
  };

  const listContentStyle = {
    paddingTop: SizeTokens.md,
    paddingBottom: insets.bottom + SizeTokens.xl,
  };

  const handleProductPress = (productId: number) => {
    navigation.navigate('ProductDetail', { productId });
  };

  return (
    <ThemedView style={[styles.container, { paddingTop }]}>
      <LoaderOverlay visible={isLoading && !favorites.length} />
      {!favorites.length && !isLoading && (
        <ThemedView style={styles.emptyContainer}>
          <ThemedText style={styles.emptyText}>{t('favorites.empty')}</ThemedText>
        </ThemedView>
      )}
      {!!favorites.length && (
        <ProductList
          products={favorites}
          onProductPress={handleProductPress}
          onRefresh={onRefresh}
          refreshing={isLoading}
          contentContainerStyle={listContentStyle}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SizeTokens.lg,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
});
