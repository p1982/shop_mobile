import { create } from 'zustand';
import type { ProductEntity } from '@/api/types';
import productsService from '@/api/services/products.service';
import { useFavoritesStore } from '../favorites/favorites.store';

/**
 * ProductsState - State and actions for products list page and category lists. / Стан та дії для сторінки списку товарів та списків категорій.
 */
type ProductsState = {
  /** Map of product IDs to product entities for the currently selected category / Карта ID товарів до об'єктів товарів для поточної обраної категорії */
  productsById: Record<number, ProductEntity>;
  /** Array of product IDs for the currently selected category / Масив ID товарів для поточної обраної категорії */
  productIds: number[];
  /** Indicates if category-specific products are being loaded / Вказує, чи завантажуються товари для конкретної категорії */
  isLoading: boolean;
  /** Error message from the last products fetch / Повідомлення про помилку останнього завантаження товарів */
  error: string | null;
  /** Fetches products belonging to a specific category / Завантажує товари, що належать до певної категорії */
  fetchByCategoryId: (categoryId: number) => Promise<void>;
  /** Map of product IDs to product entities for the latest products slider / Карта ID товарів до об'єктів товарів для слайдера останніх надходжень */
  latestProductsById: Record<number, ProductEntity>;
  /** Array of product IDs for the latest products slider / Масив ID товарів для слайдера останніх надходжень */
  latestProductIds: number[];
  /** Indicates if latest products are being loaded / Вказує, чи завантажуються останні надходження товарів */
  latestIsLoading: boolean;
  /** Fetches the most recent products for the home screen slider / Завантажує найновіші товари для слайдера на головному екрані */
  fetchLatest: () => Promise<void>;
};

/**
 * useProductsStore - Manages lists of products for category screens and the "latest" sections. / Управляє списками товарів для екранів категорій та розділів "нові надходження".
 */
export const useProductsStore = create<ProductsState>((set) => ({
  productsById: {},
  productIds: [],
  isLoading: false,
  error: null,
  latestProductsById: {},
  latestProductIds: [],
  latestIsLoading: false,

  fetchByCategoryId: async (categoryId: number) => {
    set({ isLoading: true, error: null });
    try {
      const items = await productsService.getByCategoryId(categoryId);
      const productsById = Object.fromEntries(items.map((p) => [p.id, p]));
      const productIds = items.map((p) => p.id);
      set({ productsById, productIds, isLoading: false });

      const favoriteIds = new Set<number>();
      items.forEach((product) => {
        if (product.isFavorite) {
          favoriteIds.add(product.id);
        }
      });
      useFavoritesStore.getState().syncFavoriteIds(favoriteIds);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch products';
      set({ error: message, isLoading: false, productsById: {}, productIds: [] });
    }
  },

  fetchLatest: async () => {
    set({ latestIsLoading: true });
    try {
      const result = await productsService.getList({
        page: 1,
        limit: 7,
        sortBy: 'createdAt',
        sortOrder: 'desc',
      });
      const items = result.data;
      const latestProductsById = Object.fromEntries(items.map((p) => [p.id, p]));
      const latestProductIds = items.map((p) => p.id);
      set({ latestProductsById, latestProductIds, latestIsLoading: false });

      const favoriteIds = new Set<number>();
      items.forEach((product) => {
        if (product.isFavorite) {
          favoriteIds.add(product.id);
        }
      });
      if (favoriteIds.size > 0) {
        useFavoritesStore.getState().syncFavoriteIds(favoriteIds);
      }
    } catch {
      set({ latestProductsById: {}, latestProductIds: [], latestIsLoading: false });
    }
  },
}));
