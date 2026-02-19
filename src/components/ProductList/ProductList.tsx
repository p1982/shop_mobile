import { FlatList, RefreshControl, StyleSheet, ViewStyle } from 'react-native';

import { ProductCard } from '@/components/ProductCard';
import { SizeTokens } from '@/constants/theme';
import type { ProductEntity } from '@/api/types';

export interface ProductListProps {
  products: ProductEntity[];
  onProductPress: (productId: number) => void;
  onRefresh: () => void;
  refreshing: boolean;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  ListFooterComponent?: React.ComponentType<unknown> | React.ReactElement | null;
  contentContainerStyle?: ViewStyle;
}

/**
 * ProductList - A performant list component for displaying products with pagination and refresh support.
 * @param products - Array of ProductEntity to render.
 * @param onProductPress - Callback fired when a product card is tapped.
 * @param onRefresh - Callback for pull-to-refresh action.
 * @param refreshing - Boolean indicating if the list is currently refreshing.
 * @param onEndReached - Callback for infinite scrolling.
 * @param onEndReachedThreshold - Distance from bottom to trigger onEndReached.
 * @param ListFooterComponent - Component to render at the bottom (e.g., loader).
 * @param contentContainerStyle - Optional custom styles for the internal scroll container.
 */
export function ProductList({
  products,
  onProductPress,
  onRefresh,
  refreshing,
  onEndReached,
  onEndReachedThreshold,
  ListFooterComponent,
  contentContainerStyle,
}: ProductListProps) {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => String(item.id)}
      numColumns={2}
      columnWrapperStyle={styles.row}
      contentContainerStyle={[styles.list, contentContainerStyle]}
      renderItem={({ item }) => <ProductCard item={item} onPress={() => onProductPress(item.id)} />}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      ListFooterComponent={ListFooterComponent}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: SizeTokens.xl,
  },
  row: {
    marginBottom: SizeTokens.md,
    paddingHorizontal: SizeTokens.xs,
    flexDirection: 'row',
    gap: SizeTokens.sm,
  },
});
