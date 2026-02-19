import { create } from 'zustand';
import { apiClient } from '@/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { CategoriesResponse, CategoryEntity } from '@/api';

/**
 * CategoriesState - State and actions for product categories. / Стан та дії для категорій товарів.
 */
type CategoriesState = {
  /** Map of category IDs to category entities / Карта ID категорій до об'єктів категорій */
  categoriesById: Record<number, CategoryEntity>;
  /** Array of category IDs in display order / Масив ID категорій у порядку відображення */
  categoryIds: number[];
  /** Indicates if categories are being fetched / Вказує, чи завантажуються категорії */
  isLoading: boolean;
  /** Error message from the last categories fetch / Повідомлення про помилку останнього завантаження категорій */
  error: string | null;
  /** Current search query for filtering categories / Поточний пошуковий запит для фільтрації категорій */
  search: string;
  /** Fetches all categories from the API / Завантажує всі категорії з API */
  fetchCategories: () => Promise<void>;
  /** Updates the category search query / Оновлює пошуковий запит для категорій */
  setSearch: (search: string) => void;
};

/**
 * useCategoriesStore - Manages the available product categories and their search state. / Управляє доступними категоріями товарів та їх станом пошуку.
 */
export const useCategoriesStore = create<CategoriesState>((set) => ({
  categoriesById: {},
  categoryIds: [],
  isLoading: false,
  error: null,
  search: '',

  setSearch: (search: string) => set({ search }),

  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient.get<CategoriesResponse>(ENDPOINTS.CATEGORIES);

      if (!response.success) throw new Error('Failed to fetch categories');

      const { data } = response;
      const categoriesById = Object.fromEntries(data.map((c) => [c.id, c]));
      const categoryIds = data.map((c) => c.id);
      set({ categoriesById, categoryIds, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch categories';
      set({ error: message, isLoading: false, categoriesById: {}, categoryIds: [] });
    }
  },
}));
