export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4200/api';
export const ENV = process.env.EXPO_PUBLIC_ENV;

export const DEFAULT_LANGUAGE = 'en';

export const API_BASE_URL = API_URL.replace(/\/api\/?$/, '');

export function getAbsolutePhotoUrl(photoUrl: string | undefined): string | undefined {
  if (!photoUrl) return undefined;
  if (/^https?:\/\//i.test(photoUrl)) return photoUrl;
  const path = photoUrl.startsWith('/') ? photoUrl : `/${photoUrl}`;
  return `${API_BASE_URL}${path}`;
}
