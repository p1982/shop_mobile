import { API_BASE_URL } from '@/constants/constants';

/**
 * getAbsoluteImageUrl - Transforms a relative image path into an absolute URL / Перетворює відносний шлях зображення в абсолютний URL
 * using the API_BASE_URL. It preserves already absolute URLs. / використовуючи API_BASE_URL. Зберігає вже абсолютні URL-адреси.
 * @param url - The relative or absolute image URL. / Відносний або абсолютний URL зображення.
 * @returns The absolute image URL or undefined. / Абсолютний URL зображення або undefined.
 */
export function getAbsoluteImageUrl(url: string | undefined): string | undefined {
  if (url == null || typeof url !== 'string') return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  const path = url.startsWith('/') ? url : `/${url}`;
  return `${API_BASE_URL}${path}`;
}
