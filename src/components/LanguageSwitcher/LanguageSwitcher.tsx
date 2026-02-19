import { Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, SizeTokens, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useLanguageStore } from '@/store/language/language.store';
import { useTranslation } from '@/localization/useTranslation';

/**
 * LanguageSwitcher - A component to switch the application language between English and Ukrainian.
 * It interacts with the languageStore to persist and apply language settings.
 */
export const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguageStore();
  const { t } = useTranslation();
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  return (
    <ThemedView style={styles.container}>
      <ThemedView>
        <ThemedText style={Typography.label}>{t('common.language')}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.languageSelector}>
        <Pressable
          style={[
            styles.languageButton,
            { borderColor: themeColors.gray },
            language === 'en' && {
              backgroundColor: themeColors.primary,
              borderColor: themeColors.primary,
            },
          ]}
          onPress={() => setLanguage('en')}
        >
          <ThemedText
            style={Typography.bodySmall}
            lightColor={language === 'en' ? themeColors.background : undefined}
            darkColor={language === 'en' ? themeColors.background : undefined}
          >
            {t('common.en')}
          </ThemedText>
        </Pressable>
        <Pressable
          style={[
            styles.languageButton,
            { borderColor: themeColors.gray },
            language === 'uk' && {
              backgroundColor: themeColors.primary,
              borderColor: themeColors.primary,
            },
          ]}
          onPress={() => setLanguage('uk')}
        >
          <ThemedText
            style={Typography.bodySmall}
            lightColor={language === 'uk' ? themeColors.background : undefined}
            darkColor={language === 'uk' ? themeColors.background : undefined}
          >
            {t('common.uk')}
          </ThemedText>
        </Pressable>
      </ThemedView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  languageSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SizeTokens.lg,
    marginTop: SizeTokens.lg,
  },
  languageButton: {
    paddingVertical: SizeTokens.s,
    paddingHorizontal: SizeTokens.xl,
    borderRadius: SizeTokens.xl,
    borderWidth: SizeTokens.thin,
  },
});
