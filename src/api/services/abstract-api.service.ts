import { AxiosInstance } from 'axios';

/**
 * ApiServices - Abstract base class for all API service implementations. / Абстрактний базовий клас для всіх реалізацій API-сервісів.
 * Provides wrapped axios methods for common HTTP operations. / Надає обгортки методів axios для загальних HTTP-операцій.
 */
abstract class ApiServices {
  protected apiClient: AxiosInstance;

  constructor(apiClient: AxiosInstance) {
    this.apiClient = apiClient;
  }

  /**
   * Performs a GET request. / Виконує GET-запит.
   * @param endpoint - The API endpoint URL.
   * @param options - Optional axios configuration (params, headers).
   * @returns The data from the response.
   */
  async get<T>(
    endpoint: string,
    options?: {
      params?: Record<string, unknown>;
      headers?: Record<string, string>;
    },
  ): Promise<T> {
    const response = await this.apiClient.get(endpoint, options);
    return response.data;
  }

  /**
   * Performs a POST request. / Виконує POST-запит.
   * @param endpoint - The API endpoint URL.
   * @param data - The request body.
   * @returns The data from the response.
   */
  async post<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await this.apiClient.post(endpoint, data);
    return response.data;
  }

  /**
   * Performs a PUT request. / Виконує PUT-запит.
   * @param endpoint - The API endpoint URL.
   * @param data - The request body.
   * @returns The data from the response.
   */
  async put<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await this.apiClient.put(endpoint, data);
    return response.data;
  }

  /**
   * Performs a DELETE request. / Виконує DELETE-запит.
   * @param endpoint - The API endpoint URL.
   * @returns The data from the response.
   */
  async delete<T>(endpoint: string): Promise<T> {
    const response = await this.apiClient.delete(endpoint);
    return response.data;
  }
}

export default ApiServices;
