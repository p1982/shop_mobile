import { create } from 'zustand';
import { i18n } from '@/localization/i18n';
import { storage } from '@/storage/mmkv';

export type Language = 'en' | 'uk';

/**
 * LanguageState - Persisted state for application language preferences. / Стан налаштувань мови додатка, що зберігається.
 */
type LanguageState = {
  /** Current active language code / Поточний активний код мови */
  language: Language;
  /** Updates the language, persists it to MMKV, and updates i18n instance / Оновлює мову, зберігає її в MMKV та оновлює екземпляр i18n */
  setLanguage: (lang: Language) => void;
};

const getInitialLanguage = (): Language => {
  const stored = storage.getString('lang');
  return stored === 'uk' || stored === 'en' ? stored : 'en';
};

const initialLanguage = getInitialLanguage();
i18n.locale = initialLanguage;

/**
 * useLanguageStore - Manages application localization settings and persistence. / Управляє налаштуваннями локалізації додатка та їх збереженням.
 */
export const useLanguageStore = create<LanguageState>((set) => ({
  language: initialLanguage,

  setLanguage: (lang) => {
    console.warn('[LanguageStore] Setting language to:', lang);
    i18n.locale = lang;
    console.warn('[LanguageStore] i18n.locale after set:', i18n.locale);
    storage.set('lang', lang);
    set({ language: lang });
  },
}));
