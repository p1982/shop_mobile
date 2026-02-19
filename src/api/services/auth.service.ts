import apiInstance from '@/api';
import { ENDPOINTS } from '@/constants/endpoints';
import ApiServices from '@/api/services/abstract-api.service';
import { SignupResponse, SigninResponse, SigninRequest, User, UserDTO } from '@/interfaces/User';
import { createLogger } from '@/utils/logger';

const logger = createLogger('AuthService');

/**
 * AuthService - Handles user authentication, registration, and profile management. / Обробляє автентифікацію користувачів, реєстрацію та управління профілем.
 */
class AuthService extends ApiServices {
  constructor() {
    super(apiInstance);
  }

  /**
   * Registers a new user. / Реєструє нового користувача.
   * @param user - The user registration data.
   */
  async signup(user: User): Promise<SignupResponse> {
    logger.info('Performing signup for', user.email);
    return await this.post(ENDPOINTS.AUTH.SIGNUP, user);
  }

  /**
   * Authenticates a user. / Автентифікує користувача.
   * @param credentials - User credentials (email, password).
   */
  async signin(credentials: SigninRequest): Promise<SigninResponse> {
    logger.info('Performing signin for', credentials.email);
    return await this.post(ENDPOINTS.AUTH.SIGNIN, credentials);
  }

  /**
   * Logs out the current user. / Виходить із системи поточного користувача.
   * @param data - Optional refresh token to invalidate.
   */
  async logout(data?: { refreshToken?: string }): Promise<{ message: string } | void> {
    logger.info('Performing logout');
    return await this.post(ENDPOINTS.AUTH.LOGOUT, data || {});
  }

  /**
   * Refreshes the access token using a refresh token. / Оновлює токен доступу за допомогою токена оновлення.
   * @param refreshToken - The existing refresh token.
   */
  async refresh(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    logger.info('Refreshing token');
    return await this.post(ENDPOINTS.AUTH.REFRESH, { refreshToken });
  }

  /**
   * Fetches the profile of the currently authenticated user. / Завантажує профіль поточного автентифікованого користувача.
   */
  async getProfile(): Promise<UserDTO> {
    logger.info('Fetching profile');
    return await this.get(ENDPOINTS.AUTH.PROFILE);
  }

  /**
   * Updates the authenticated user's profile. / Оновлює профіль автентифікованого користувача.
   * @param data - Partial user data to update.
   */
  async updateProfile(data: Partial<User>): Promise<UserDTO> {
    logger.info('Updating profile');
    return await this.post(ENDPOINTS.AUTH.PROFILE_UPDATE, data);
  }

  /**
   * Uploads a profile photo for the authenticated user. / Завантажує фото профілю для автентифікованого користувача.
   * @param photoUri - The local URI of the photo to upload.
   */
  async uploadPhoto(photoUri: string): Promise<UserDTO> {
    logger.info('Uploading photo');
    const formData = new FormData();
    formData.append('photo', {
      uri: photoUri,
      type: 'image/jpeg',
      name: 'photo.jpg',
    } as unknown as Blob);

    const response = await this.apiClient.post(ENDPOINTS.AUTH.PROFILE_PHOTO, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    const data = response.data as UserDTO | { user: UserDTO };
    return 'user' in data && data.user ? data.user : (data as UserDTO);
  }
}

const authService = new AuthService();

export default authService;
