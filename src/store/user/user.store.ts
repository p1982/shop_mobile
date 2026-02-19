import { create } from 'zustand';
import { SignupRequest, SigninRequest, SignupData, User } from '@/interfaces/User';
import authService from '@/api/services/auth.service';
import { storage } from '@/storage/mmkv';
import { createLogger } from '@/utils/logger';
import { handleAxiosError } from '@/utils/error';

const logger = createLogger('UserStore');

/**
 * UserStore - State and actions for user authentication and profile management. / Стан та дії для автентифікації користувача та управління профілем.
 */
interface UserStore {
  /** Currently logged-in user profile / Профіль поточного авторизованого користувача */
  user: SignupData['user'] | null;
  /** JWT refresh token / JWT токен оновлення */
  refreshToken: string | null;
  /** JWT access token / JWT токен доступу */
  accessToken: string | null;
  /** Indicates if an authentication operation is in progress / Вказує, чи виконується операція автентифікації */
  loading: boolean;
  /** Error message from the last auth operation / Повідомлення про помилку останньої операції автентифікації */
  error: string | null;
  /** Whether the authentication state has been initialized from storage / Чи був стан автентифікації ініціалізований зі сховища */
  isInitialized: boolean;
  /** Performs user registration / Виконує реєстрацію користувача */
  fetchSignup: (user: SignupRequest) => Promise<void>;
  /** Performs user sign-in / Виконує вхід користувача */
  fetchSignin: (credentials: SigninRequest) => Promise<void>;
  /** Logs the user out and clears all persisted data / Виходить із системи та очищає всі збережені дані */
  logout: () => Promise<void>;
  /** Checks and initializes the user's auth state from storage/refresh token / Перевіряє та ініціалізує стан автентифікації користувача зі сховища/токена оновлення */
  checkAuth: () => Promise<void>;
  /** Fetches the user's latest profile information / Завантажує останню інформацію про профіль користувача */
  fetchProfile: () => Promise<void>;
  /** Updates the user's profile details / Оновлює дані профілю користувача */
  updateProfile: (data: Partial<SignupData['user']>) => Promise<void>;
  /** Uploads a new profile photo for the user / Завантажує нове фото профілю користувача */
  uploadPhoto: (photoUri: string) => Promise<void>;
}

/**
 * useUserStore - Core store for authentication, session management, and user data. / Основне сховище для автентифікації, управління сесіями та даними користувача.
 */
const useUserStore = create<UserStore>()((set) => ({
  refreshToken: null,
  loading: false,
  user: null,
  accessToken: null,
  error: null,
  isInitialized: false,
  checkAuth: async () => {
    try {
      const token = storage.getString('token');
      const refreshToken = storage.getString('refreshToken');

      if (token && refreshToken) {
        try {
          const res = await authService.refresh(refreshToken);
          storage.set('token', res.accessToken);
          storage.set('refreshToken', res.refreshToken);
          set({
            accessToken: res.accessToken,
            refreshToken: res.refreshToken,
          });
        } catch (refreshError) {
          logger.error('Token refresh failed', refreshError);
          storage.remove('token');
          storage.remove('refreshToken');
          set({ accessToken: null, refreshToken: null });
        }
      }
    } catch (error) {
      logger.error('Check auth failed', error);
    } finally {
      set({ isInitialized: true });
    }
  },
  fetchSignup: async (user: SignupRequest) => {
    set({ loading: true });
    try {
      const res = await authService.signup(user);
      storage.set('token', res.accessToken);
      storage.set('refreshToken', res.refreshToken);
      set({
        user: res.user,
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
        error: null,
      });
    } catch (error) {
      logger.error('Signup failed', error);
      set({ error: handleAxiosError(error) });
    } finally {
      set({ loading: false });
    }
  },
  fetchSignin: async (credentials: SigninRequest) => {
    set({ loading: true });
    try {
      const res = await authService.signin(credentials);
      storage.set('token', res.accessToken);
      storage.set('refreshToken', res.refreshToken);
      set({
        user: res.user,
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
        error: null,
      });
    } catch (error) {
      logger.error('Signin failed', error);
      set({ error: handleAxiosError(error) });
    } finally {
      set({ loading: false });
    }
  },
  logout: async () => {
    set({ loading: true });
    try {
      const { refreshToken } = useUserStore.getState();
      await authService.logout(refreshToken ? { refreshToken } : undefined);
      storage.remove('token');
      storage.remove('refreshToken');
      set({
        user: null,
        accessToken: null,
        refreshToken: null,
      });
      const { useFavoritesStore } = await import('@/store/favorites/favorites.store');
      useFavoritesStore.getState().clearFavorites();
    } catch (error) {
      logger.error('Logout failed', error);
      set({ error: handleAxiosError(error) });
    } finally {
      set({ loading: false });
    }
  },
  fetchProfile: async () => {
    set({ loading: true });
    try {
      const profile = await authService.getProfile();
      set({ user: profile, error: null });
    } catch (error) {
      logger.error('Fetch profile failed', error);
      set({ error: handleAxiosError(error) });
    } finally {
      set({ loading: false });
    }
  },
  updateProfile: async (data: Partial<User>) => {
    set({ loading: true });
    try {
      const updatedProfile = await authService.updateProfile(data);
      set({ user: updatedProfile, error: null });
    } catch (error) {
      logger.error('Update profile failed', error);
      set({ error: handleAxiosError(error) });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  uploadPhoto: async (photoUri: string) => {
    set({ loading: true });
    try {
      const updatedProfile = await authService.uploadPhoto(photoUri);
      set({ user: updatedProfile, error: null });
    } catch (error) {
      logger.error('Upload photo failed', error);
      set({ error: handleAxiosError(error) });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
}));

export default useUserStore;
