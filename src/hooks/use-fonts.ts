import { useFonts } from 'expo-font';

/**
 * useFontScheme - Loads the application's font assets (Montserrat). / Завантажує шрифти додатка (Montserrat).
 * @returns A boolean indicating whether the fonts are finished loading. / Булеве значення, що вказує, чи завершено завантаження шрифтів.
 */
export function useFontScheme() {
  const [fontsLoaded] = useFonts({
    'Montserrat-Regular': require('../../assets/fonts/Montserrat-Regular.ttf'),
    'Montserrat-Medium': require('../../assets/fonts/Montserrat-Medium.ttf'),
    'Montserrat-SemiBold': require('../../assets/fonts/Montserrat-SemiBold.ttf'),
    'Montserrat-Bold': require('../../assets/fonts/Montserrat-Bold.ttf'),
  });

  return fontsLoaded;
}
