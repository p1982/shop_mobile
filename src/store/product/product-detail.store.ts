import { create } from 'zustand';
import type { ProductEntity } from '@/api/types';
import productsService from '@/api/services/products.service';
import { useFavoritesStore } from '../favorites/favorites.store';

/**
 * ProductDetailState - State and actions for the single product detail view. / Стан та дії для перегляду деталей одного товару.
 */
interface ProductDetailState {
  /** The currently loaded product entity / Поточний завантажений об'єкт товару */
  product: ProductEntity | null;
  /** Indicates if the product details are being loaded / Вказує, чи завантажуються деталі товару */
  isLoading: boolean;
  /** Error message from the last product fetch / Повідомлення про помилку останнього завантаження товару */
  error: string | null;
  /** Fetches a single product by its ID and synchronizes its favorite status / Завантажує один товар за його ID та синхронізує його статус в улюблених */
  fetchProduct: (productId: number, t: (key: string) => string) => Promise<void>;
  /** Resets the product detail state / Скидає стан деталей товару */
  reset: () => void;
}

/**
 * useProductDetailStore - Manages state for viewing a single product's extended details. / Управляє станом для перегляду розширених деталей одного товару.
 */
export const useProductDetailStore = create<ProductDetailState>((set) => ({
  product: null,
  isLoading: true,
  error: null,

  fetchProduct: async (productId, t) => {
    set({ isLoading: true, error: null });
    try {
      const data = await productsService.getById(productId);

      if (!data) {
        set({ error: t('productDetail.notFound'), isLoading: false });
        return;
      }

      set({ product: data, isLoading: false });

      if (data.isFavorite) {
        useFavoritesStore.getState().syncFavoriteIds(new Set([data.id]));
      }
    } catch {
      set({ error: t('productDetail.error'), isLoading: false });
    }
  },

  reset: () => set({ product: null, isLoading: true, error: null }),
}));
