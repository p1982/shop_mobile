import axios from 'axios';
import { setupInterceptors } from './interceptors';
import { API_URL } from '@/constants/constants';
import { ApiClient, apiClient } from './ApiClient';
export type { CategoryEntity, CategoriesResponse, ProductEntity, ProductsResponse } from './types';

export { ApiClient, apiClient };

const apiInstance = axios.create({
  baseURL: API_URL || 'http://localhost:4200/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

setupInterceptors(apiInstance);

export default apiInstance;
