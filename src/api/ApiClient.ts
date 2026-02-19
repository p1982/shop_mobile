import { API_URL } from '@/constants/constants';
import { useApiErrorStore } from '@/store/error/apiError.store';

type RequestConfig = RequestInit & { timeout?: number; params?: QueryParams };

type QueryParams = Record<string, string | number | boolean | undefined>;

export class ApiClient {
  private baseURL: string;
  private defaultTimeout = 10000;

  constructor(baseURL: string = API_URL) {
    this.baseURL = baseURL.replace(/\/$/, '');
  }

  private buildQueryString(params: QueryParams): string {
    const entries = Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== '',
    );
    if (!entries.length) return '';
    const search = entries
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
      .join('&');
    return `?${search}`;
  }

  private buildUrl(path: string, params?: QueryParams): string {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const query = params ? this.buildQueryString(params) : '';
    return `${this.baseURL}${normalizedPath}${query}`;
  }

  private async request<T>(url: string, config: RequestConfig = {}): Promise<T> {
    const { params, timeout = this.defaultTimeout, ...init } = config;
    const fullUrl = this.buildUrl(url, params);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      if (__DEV__ && typeof console !== 'undefined') {
        console.warn('[API] Request:', init.method || 'GET', fullUrl);
      }

      const response = await fetch(fullUrl, {
        ...init,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...init.headers,
        },
      });

      clearTimeout(timeoutId);

      if (__DEV__ && typeof console !== 'undefined') {
        console.warn('[API] Response:', fullUrl, response.status);
      }

      if (!response.ok) {
        let errorMessage = `HTTP ${response.status}`;
        try {
          const contentType = response.headers.get('content-type');
          if (contentType?.includes('application/json')) {
            const errorData = await response.json();
            if (errorData && typeof errorData === 'object') {
              const message = errorData.message || errorData.response?.message;
              if (Array.isArray(message)) {
                errorMessage = message.join('\n');
              } else if (typeof message === 'string') {
                errorMessage = message;
              }
            }
          } else {
            const errorText = await response.text();
            if (errorText) {
              errorMessage = errorText;
            }
          }
        } catch {}
        const error = new Error(errorMessage);
        (error as Error & { status?: number }).status = response.status;
        throw error;
      }

      const contentType = response.headers.get('content-type');
      if (contentType?.includes('application/json')) {
        return (await response.json()) as T;
      }

      return (await response.text()) as T;
    } catch (error) {
      clearTimeout(timeoutId);
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      useApiErrorStore.getState().setError(errorMessage);
      if (__DEV__ && typeof console !== 'undefined') {
        console.error('[API] Error:', fullUrl, errorMessage);
      }
      throw error;
    }
  }

  async get<T>(url: string, params?: QueryParams, config?: RequestConfig): Promise<T> {
    return this.request<T>(url, { ...config, params, method: 'GET' });
  }

  async post<T>(url: string, data?: unknown, config?: RequestConfig): Promise<T> {
    return this.request<T>(url, {
      ...config,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(url: string, data?: unknown, config?: RequestConfig): Promise<T> {
    return this.request<T>(url, {
      ...config,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(url: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(url, { ...config, method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();
