import { storage } from '@/storage/mmkv';
import { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { replace } from '@/navigation/navigationRef';
import { useApiErrorStore } from '@/store/error/apiError.store';
import { Flows } from '@/navigation/flows';
import { handleAxiosError } from '@/utils/error';
import { ENDPOINTS } from '@/constants/endpoints';

const handleLogout = async () => {
  storage.remove('token');
  storage.remove('refreshToken');

  const { default: useUserStore } = await import('@/store/user/user.store');
  useUserStore.setState({
    user: null,
    accessToken: null,
    refreshToken: null,
  });

  replace(Flows.AuthFlow);
};

export const setupInterceptors = (apiInstance: AxiosInstance) => {
  apiInstance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const token = storage.getString('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      if (config.url === '/auth/refresh') {
        (config as InternalAxiosRequestConfig & { _isRefreshRequest?: boolean })._isRefreshRequest =
          true;
      }
      if (__DEV__) {
        const url = config.baseURL ? `${config.baseURL}${config.url}` : config.url;
        console.warn('[API] Request:', config.method?.toUpperCase() || 'GET', url);
      }
      return config;
    },
    (error) => {
      if (__DEV__) {
        console.error('[API] Request Error:', error);
      }
      return Promise.reject(error);
    },
  );
  apiInstance.interceptors.response.use(
    (response) => {
      if (__DEV__) {
        const url = response.config.baseURL
          ? `${response.config.baseURL}${response.config.url}`
          : response.config.url;
        console.warn('[API] Response:', response.status, url);
      }
      return response;
    },
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
        _isRefreshRequest?: boolean;
      };

      if (originalRequest._isRefreshRequest && error.response?.status === 401) {
        await handleLogout();
        return Promise.reject(error);
      }

      if (!originalRequest._isRefreshRequest) {
        const errorMessage = handleAxiosError(error);
        useApiErrorStore.getState().setError(errorMessage);

        if (__DEV__) {
          const url = error.config?.baseURL
            ? `${error.config.baseURL}${error.config.url}`
            : error.config?.url ?? '';
          console.error('[API] Error:', url, errorMessage, error.code);
        }
      }

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const refreshToken = storage.getString('refreshToken');

          if (!refreshToken) {
            await handleLogout();
            return Promise.reject(error);
          }

          const response = await apiInstance.post(ENDPOINTS.AUTH.REFRESH, { refreshToken });
          const { accessToken: newToken, refreshToken: newRefreshToken } = response.data;

          storage.set('token', newToken);
          storage.set('refreshToken', newRefreshToken);

          const { default: useUserStore } = await import('@/store/user/user.store');
          useUserStore.setState({
            accessToken: newToken,
            refreshToken: newRefreshToken,
          });

          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return apiInstance(originalRequest);
        } catch (refreshError) {
          await handleLogout();
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    },
  );
};
