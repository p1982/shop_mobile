import { create } from 'zustand';
import type { ProductEntity } from '@/api/types';
import productsService from '@/api/services/products.service';
import { useFavoritesStore } from '../favorites/favorites.store';

export type SortKey = 'newest' | 'priceAsc' | 'priceDesc' | 'title';

/**
 * ExploreState - State and actions for product searching, filtering, and discovery. / Стан та дії для пошуку, фільтрації та вивчення товарів.
 */
interface ExploreState {
  /** Current search query / Поточний пошуковий запит */
  search: string;
  /** Current sorting criteria / Поточний критерій сортування */
  sortKey: SortKey;
  /** List of product results / Список результатів пошуку товарів */
  results: ProductEntity[];
  /** Indicates if initial results are being loaded / Вказує, чи завантажуються початкові результати */
  isLoading: boolean;
  /** Indicates if more results are being loaded (pagination) / Вказує, чи завантажуються додаткові результати (пагінація) */
  isFetchingMore: boolean;
  /** Current page number for pagination / Поточний номер сторінки для пагінації */
  page: number;
  /** Total number of available pages / Загальна кількість доступних сторінок */
  totalPages: number;
  /** Optional category filter / Необов'язковий фільтр за категорією */
  categoryId?: number;

  /** Updates the search query / Оновлює пошуковий запит */
  setSearch: (search: string) => void;
  /** Updates the sorting criteria / Оновлює критерій сортування */
  setSortKey: (sortKey: SortKey) => void;
  /** Sets or clears the category filter / Встановлює або очищає фільтр за категорією */
  setCategoryId: (categoryId: number | undefined) => void;
  /** Fetches results from the API with optional pagination support / Завантажує результати з API з опціональною підтримкою пагінації */
  fetchResults: (targetPage?: number, append?: boolean) => Promise<void>;
  /** Resets the explore state to initial values / Скидає стан вивчення до початкових значень */
  reset: () => void;
}

const resolveSort = (sortKey: SortKey) => {
  switch (sortKey) {
    case 'priceAsc':
      return { sortBy: 'price' as const, sortOrder: 'asc' as const };
    case 'priceDesc':
      return { sortBy: 'price' as const, sortOrder: 'desc' as const };
    case 'title':
      return { sortBy: 'title' as const, sortOrder: 'asc' as const };
    case 'newest':
    default:
      return { sortBy: 'createdAt' as const, sortOrder: 'desc' as const };
  }
};

/**
 * useExploreStore - Manages the complex state for searching and browsing products. / Управляє складним станом пошуку та перегляду товарів.
 */
export const useExploreStore = create<ExploreState>((set, get) => ({
  search: '',
  sortKey: 'newest',
  results: [],
  isLoading: false,
  isFetchingMore: false,
  page: 1,
  totalPages: 1,
  categoryId: undefined,

  setSearch: (search) => set({ search }),
  setSortKey: (sortKey) => set({ sortKey }),
  setCategoryId: (categoryId) => set({ categoryId }),

  fetchResults: async (targetPage = 1, append = false) => {
    if (targetPage === 1) {
      set({ isLoading: true });
    } else {
      set({ isFetchingMore: true });
    }

    const { search, sortKey, categoryId } = get();
    const { sortBy, sortOrder } = resolveSort(sortKey);

    try {
      const response = await productsService.getList({
        page: targetPage,
        limit: 20,
        search: search.trim() || undefined,
        categoryId,
        sortBy,
        sortOrder,
      });

      const items = response.data;
      set((state) => ({
        results: append ? [...state.results, ...items] : items,
        totalPages: response.totalPages,
        page: targetPage,
        isLoading: false,
        isFetchingMore: false,
      }));

      const favoriteIds = new Set<number>();
      items.forEach((product: ProductEntity) => {
        if (product.isFavorite) {
          favoriteIds.add(product.id);
        }
      });
      if (favoriteIds.size > 0) {
        useFavoritesStore.getState().syncFavoriteIds(favoriteIds);
      }
    } catch {
      if (!append) {
        set({ results: [], totalPages: 1, page: 1 });
      }
      set({ isLoading: false, isFetchingMore: false });
    }
  },

  reset: () =>
    set({
      search: '',
      sortKey: 'newest',
      results: [],
      isLoading: false,
      isFetchingMore: false,
      page: 1,
      totalPages: 1,
      categoryId: undefined,
    }),
}));
