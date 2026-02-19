import { create } from 'zustand';
import type { ProductEntity } from '@/api/types';
import favoritesService from '@/api/services/favorites.service';

/**
 * FavoritesState - State and actions for managing user's favorite products. / Стан та дії для управління улюбленими товарами користувача.
 */
type FavoritesState = {
  /** Map of product IDs to product entities for quick access / Карта ID товарів до об'єктів товарів для швидкого доступу */
  favoritesById: Record<number, ProductEntity>;
  /** Array of favorite product IDs / Масив ID улюблених товарів */
  favoriteIds: number[];
  /** Indicates if a favorites operation is in progress / Вказує, чи виконується операція з улюбленими товарами */
  isLoading: boolean;
  /** Stores the last error message from a favorites operation / Зберігає останнє повідомлення про помилку операції з улюбленими товарами */
  error: string | null;
  /** Fetches the full list of favorite products from the server / Завантажує повний список улюблених товарів із сервера */
  fetchFavorites: () => Promise<void>;
  /** Toggles the favorite status of a product and returns the new status / Перемикає статус улюбленого для товару та повертає новий статус */
  toggleFavorite: (productId: number) => Promise<boolean>;
  /** Returns true if the given product ID is in the favorites list / Повертає true, якщо заданий ID товару є у списку улюблених */
  isFavorite: (productId: number) => boolean;
  /** Synchronizes a set of product IDs into the favorites list / Синхронізує набір ID товарів у список улюблених */
  syncFavoriteIds: (favoriteIds: Set<number>) => void;
  /** Clears the favorites state locally / Очищає стан улюблених локально */
  clearFavorites: () => void;
};

/**
 * useFavoritesStore - Manages the global collection of favorite products. / Управляє глобальною колекцією улюблених товарів.
 */
export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoritesById: {},
  favoriteIds: [],
  isLoading: false,
  error: null,

  fetchFavorites: async () => {
    set({ isLoading: true, error: null });
    try {
      const list = await favoritesService.getFavorites();
      const favoritesById = Object.fromEntries(list.map((p) => [p.id, p]));
      const favoriteIds = list.map((p) => p.id);
      set({ favoritesById, favoriteIds, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch favorites';
      set({
        error: message,
        isLoading: false,
        favoritesById: {},
        favoriteIds: [],
      });
    }
  },

  toggleFavorite: async (productId: number) => {
    const { favoriteIds: currentIds } = get();
    const wasFavorite = currentIds.includes(productId);

    const nextIds = wasFavorite
      ? currentIds.filter((id) => id !== productId)
      : [...currentIds, productId];
    set({ favoriteIds: nextIds });

    try {
      const response = await favoritesService.toggleFavorite(productId);

      if (__DEV__) {
        console.warn('[FavoritesStore] Toggle response:', JSON.stringify(response));
      }

      const isFavoriteNow = response.isFavorite;
      const product = response.data as ProductEntity | undefined;

      if (isFavoriteNow && product) {
        set((state) => ({
          favoritesById: { ...state.favoritesById, [product.id]: product },
          favoriteIds: state.favoriteIds.includes(productId)
            ? state.favoriteIds
            : [...state.favoriteIds, productId],
        }));
      } else {
        set((state) => {
          const nextById = { ...state.favoritesById };
          delete nextById[productId];
          return {
            favoritesById: nextById,
            favoriteIds: state.favoriteIds.filter((id) => id !== productId),
          };
        });
      }

      return isFavoriteNow;
    } catch (err) {
      if (__DEV__) {
        console.error('[FavoritesStore] Toggle error:', err);
      }
      set({ favoriteIds: currentIds });
      const message = err instanceof Error ? err.message : 'Failed to toggle favorite';
      set({ error: message });
      throw err;
    }
  },

  isFavorite: (productId: number) => {
    return get().favoriteIds.includes(productId);
  },

  syncFavoriteIds: (newFavoriteIds: Set<number>) => {
    const currentIds = get().favoriteIds;
    const merged = new Set([...currentIds, ...newFavoriteIds]);
    set({ favoriteIds: [...merged] });
  },

  clearFavorites: () => {
    set({ favoritesById: {}, favoriteIds: [], error: null });
  },
}));
