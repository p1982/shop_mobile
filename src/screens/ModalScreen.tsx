import { StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SizeTokens } from '@/constants/theme';
import { useTranslation } from '@/localization/useTranslation';

export default function ModalScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  return (
    <ThemedView
      style={[
        styles.container,
        { paddingTop: insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.md },
      ]}
    >
      <ThemedText type="title">{t('modal.title')}</ThemedText>
      <Pressable onPress={() => navigation.goBack()} style={styles.link}>
        <ThemedText type="link">{t('modal.text')}</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SizeTokens.xl,
  },
  link: {
    marginTop: SizeTokens.smd,
    paddingVertical: SizeTokens.smd,
  },
});
