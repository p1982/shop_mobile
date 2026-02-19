import { I18n } from 'i18n-js';
import * as Localization from 'expo-localization';

import en from './locales/en.json';
import uk from './locales/uk.json';

export const i18n = new I18n({
  en,
  uk,
});

i18n.enableFallback = true;
i18n.locale = Localization.getLocales()[0]?.languageCode ?? 'en';
