import { create } from 'zustand';

/**
 * ProfileErrors - Validation errors for the profile editing form. / Помилки валідації для форми редагування профілю.
 */
interface ProfileErrors {
  /** Error message for the name field / Повідомлення про помилку для поля імені */
  name: string;
  /** Error message for the email field / Повідомлення про помилку для поля email */
  email: string;
}

/**
 * ProfileFormState - State and actions for the user profile editing form. / Стан та дії для форми редагування профілю користувача.
 */
interface ProfileFormState {
  /** Current name input in the form / Поточне ім'я у формі */
  name: string;
  /** Current email input in the form / Поточний email у формі */
  email: string;
  /** Current validation errors / Поточні помилки валідації */
  errors: ProfileErrors;
  /** Updates the name field / Оновлює поле імені */
  setName: (name: string) => void;
  /** Updates the email field / Оновлює поле email */
  setEmail: (email: string) => void;
  /** Updates the validation errors / Оновлює помилки валідації */
  setErrors: (errors: ProfileErrors) => void;
  /** Resets the form, optionally with initial user data / Скидає форму, опціонально з початковими даними користувача */
  reset: (initialData?: { name: string; email: string }) => void;
}

/**
 * useProfileFormStore - Manages the temporary state of the user profile edition form. / Управляє тимчасовим станом форми редагування профілю користувача.
 */
export const useProfileFormStore = create<ProfileFormState>((set) => ({
  name: '',
  email: '',
  errors: { name: '', email: '' },

  setName: (name) => set({ name }),
  setEmail: (email) => set({ email }),
  setErrors: (errors) => set({ errors }),
  reset: (initialData) =>
    set({
      name: initialData?.name ?? '',
      email: initialData?.email ?? '',
      errors: { name: '', email: '' },
    }),
}));
