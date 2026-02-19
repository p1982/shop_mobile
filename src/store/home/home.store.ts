import { create } from 'zustand';

/**
 * HomeState - State and actions for the Home screen. / Стан та дії для головного екрана.
 */
interface HomeState {
  /** Current index of the featured product slider / Поточний індекс слайдера популярних товарів */
  activeIndex: number;
  /** Updates the slider index with support for functional updates / Оновлює індекс слайдера з підтримкою функціональних оновлень */
  setActiveIndex: (index: number | ((prev: number) => number)) => void;
  /** Resets the home screen state / Скидає стан головного екрана */
  reset: () => void;
}

/**
 * useHomeStore - Manages ephemeral state for the Home screen, such as slider position. / Управляє миттєвим станом головного екрана, таким як позиція слайдера.
 */
export const useHomeStore = create<HomeState>((set) => ({
  activeIndex: 0,
  setActiveIndex: (index) =>
    set((state) => ({
      activeIndex: typeof index === 'function' ? index(state.activeIndex) : index,
    })),
  reset: () => set({ activeIndex: 0 }),
}));
