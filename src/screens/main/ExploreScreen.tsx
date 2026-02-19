import { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import Input from '@/components/Input/Input';
import { ProductList } from '@/components/ProductList';
import { SizeTokens } from '@/constants/theme';
import { LoaderOverlay } from '@/components/Overlay/LoaderOverlay';
import { useTranslation } from '@/localization/useTranslation';
import type { ProductEntity } from '@/api/types';
import { useExploreStore } from '@/store/explore/explore.store';
import { FilterChip } from '@/components/FilterChip';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { MainTabsParamList } from '@/navigation/types';

/**
 * ExploreScreen - Allows users to search and sort through the entire product catalog. / Дозволяє користувачам шукати та сортувати весь каталог товарів.
 * Supports keyword search, various sorting options, and infinite scroll pagination. / Підтримує пошук за ключовими словами, різні варіанти сортування та пагінацію з нескінченним прокручуванням.
 */
export default function ExploreScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const paddingTop = insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.md;
  const navigation = useNavigation<NativeStackNavigationProp<MainTabsParamList>>();

  const search = useExploreStore((state) => state.search);
  const setSearch = useExploreStore((state) => state.setSearch);
  const sortKey = useExploreStore((state) => state.sortKey);
  const setSortKey = useExploreStore((state) => state.setSortKey);
  const results = useExploreStore((state) => state.results);
  const isLoading = useExploreStore((state) => state.isLoading);
  const isFetchingMore = useExploreStore((state) => state.isFetchingMore);
  const page = useExploreStore((state) => state.page);
  const totalPages = useExploreStore((state) => state.totalPages);
  const fetchResults = useExploreStore((state) => state.fetchResults);
  const setCategoryId = useExploreStore((state) => state.setCategoryId);

  const handleRefresh = () => {
    fetchResults(1, false);
  };

  const handleLoadMore = () => {
    if (!isFetchingMore && !isLoading && page < totalPages) {
      fetchResults(page + 1, true);
    }
  };

  useEffect(() => {
    setCategoryId(undefined);
  }, [setCategoryId]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchResults(1, false);
    }, 400);

    return () => clearTimeout(handler);
  }, [search, sortKey, fetchResults]);

  const handleProductPress = (productId: number) => {
    navigation.navigate('ProductDetail', { productId });
  };

  return (
    <ThemedView style={[styles.screen, { paddingTop }]}>
      <Input
        text=""
        placeholder={t('tabs.search')}
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        autoCapitalize="none"
        clearButtonMode="always"
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.sortScrollView}
        contentContainerStyle={styles.sortRow}
      >
        <FilterChip
          label={t('products.sort.newest')}
          selected={sortKey === 'newest'}
          onPress={() => setSortKey('newest')}
        />
        <FilterChip
          label={t('products.sort.priceAsc')}
          selected={sortKey === 'priceAsc'}
          onPress={() => setSortKey('priceAsc')}
        />
        <FilterChip
          label={t('products.sort.priceDesc')}
          selected={sortKey === 'priceDesc'}
          onPress={() => setSortKey('priceDesc')}
        />
        <FilterChip
          label={t('products.sort.title')}
          selected={sortKey === 'title'}
          onPress={() => setSortKey('title')}
        />
      </ScrollView>

      <LoaderOverlay visible={isLoading && page === 1} />

      <ThemedView style={styles.content}>
        {!results.length && !isLoading && (
          <ThemedText style={styles.emptyText}>{t('products.empty')}</ThemedText>
        )}
        {(!!results.length || isLoading) && (
          <ProductList
            products={results}
            onProductPress={handleProductPress}
            onRefresh={handleRefresh}
            refreshing={isLoading}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            contentContainerStyle={{
              paddingTop: SizeTokens.md,
              paddingBottom: insets.bottom + SizeTokens.xl,
            }}
          />
        )}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  sortScrollView: {
    flexGrow: 0,
  },
  sortRow: {
    paddingHorizontal: SizeTokens.lg,
    paddingVertical: SizeTokens.sm,
    gap: SizeTokens.sm,
  },
  content: {
    flex: 1,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: SizeTokens.xl,
  },
});
