import { useLanguageStore } from '@/store/language/language.store';
import { i18n } from './i18n';

export const useTranslation = () => {
  const language = useLanguageStore((s) => s.language);

  return {
    t: i18n.t.bind(i18n),
    language,
  };
};
