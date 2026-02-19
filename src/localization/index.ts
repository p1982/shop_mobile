import { i18n } from '@/localization/i18n';

export const t = (key: string, params?: Record<string, string | number>) => i18n.t(key, params);
