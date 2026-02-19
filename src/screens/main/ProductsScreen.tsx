import { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { LoaderOverlay } from '@/components/Overlay/LoaderOverlay';
import { ProductList } from '@/components/ProductList';
import Input from '@/components/Input/Input';
import { SizeTokens } from '@/constants/theme';
import { useExploreStore } from '@/store/explore/explore.store';
import { FilterChip } from '@/components/FilterChip';
import { useTranslation } from '@/localization/useTranslation';
import type { MainTabsParamList } from '@/navigation/types';

/**
 * ProductsScreen - Displays a list of products filtered by a specific category. / Відображає список товарів, відфільтрованих за певною категорією.
 * Features keyword search within the category and various sorting options. / Містить пошук за ключовими словами в межах категорії та різні варіанти сортування.
 */
export default function ProductsScreen() {
  const route = useRoute<RouteProp<MainTabsParamList, 'Products'>>();
  const { categoryId } = route.params;
  const navigation = useNavigation<NativeStackNavigationProp<MainTabsParamList>>();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const paddingTop = insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.md;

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

  useEffect(() => {
    setCategoryId(categoryId);
  }, [categoryId, setCategoryId]);

  const onRefresh = () => {
    fetchResults(1, false);
  };

  const handleLoadMore = () => {
    if (!isFetchingMore && !isLoading && page < totalPages) {
      fetchResults(page + 1, true);
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchResults(1, false);
    }, 300);
    return () => clearTimeout(handler);
  }, [search, sortKey, fetchResults]);

  const listContentStyle = {
    paddingTop: SizeTokens.md,
    paddingBottom: insets.bottom + SizeTokens.xl,
  };

  const handleProductPress = (productId: number) => {
    navigation.navigate('ProductDetail', { productId });
  };

  return (
    <ThemedView style={[styles.container, { paddingTop }]}>
      <LoaderOverlay visible={isLoading && page === 1} />
      <Input
        text=""
        placeholder={t('tabs.search')}
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        autoCapitalize="none"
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

      <ThemedView style={styles.content}>
        {!results.length && !isLoading && (
          <ThemedText style={styles.empty}>{t('products.empty')}</ThemedText>
        )}
        {(!!results.length || isLoading) && (
          <ProductList
            products={results}
            onProductPress={handleProductPress}
            onRefresh={onRefresh}
            refreshing={isLoading && page === 1}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            contentContainerStyle={listContentStyle}
          />
        )}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SizeTokens.lg,
  },

  sortScrollView: {
    flexGrow: 0,
  },
  sortRow: {
    paddingVertical: SizeTokens.sm,
    gap: SizeTokens.sm,
  },
  content: {
    flex: 1,
  },
  empty: {
    textAlign: 'center',
    marginTop: SizeTokens.xl,
  },
});
