import { create } from 'zustand';

/**
 * ApiErrorState - Global state for handling and displaying API errors. / Глобальний стан для обробки та відображення помилок API.
 */
type ApiErrorState = {
  /** The current error message to display / Поточне повідомлення про помилку для відображення */
  message: string | null;
  /** Sets a new error message / Встановлює нове повідомлення про помилку */
  setError: (message: string) => void;
  /** Clears the current error message / Очищає поточне повідомлення про помилку */
  clearError: () => void;
};

/**
 * useApiErrorStore - Provides a global mechanism to capture and display API errors (e.g., via a toast). / Надає глобальний механізм для захоплення та відображення помилок API (наприклад, через спливаючий тост).
 */
export const useApiErrorStore = create<ApiErrorState>((set) => ({
  message: null,
  setError: (message) => set({ message }),
  clearError: () => set({ message: null }),
}));
