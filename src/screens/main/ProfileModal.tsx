import { useEffect } from 'react';
import { StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SizeTokens, Colors } from '@/constants/theme';
import { useTranslation } from '@/localization/useTranslation';
import Input from '@/components/Input/Input';
import Button from '@/components/Button/Button';
import useUserStore from '@/store/user/user.store';
import { useProfileFormStore } from '@/store/user/profile-form.store';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Error } from '@/components/Error';

interface ProfileErrors {
  name: string;
  email: string;
}

export default function ProfileModal() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const user = useUserStore((state) => state.user);
  const updateProfile = useUserStore((state) => state.updateProfile);
  const loading = useUserStore((state) => state.loading);

  const name = useProfileFormStore((state) => state.name);
  const setName = useProfileFormStore((state) => state.setName);
  const email = useProfileFormStore((state) => state.email);
  const setEmail = useProfileFormStore((state) => state.setEmail);
  const errors = useProfileFormStore((state) => state.errors);
  const setErrors = useProfileFormStore((state) => state.setErrors);
  const reset = useProfileFormStore((state) => state.reset);

  useEffect(() => {
    if (user) {
      reset({ name: user.name || '', email: user.email || '' });
    }
  }, [user, reset]);

  useEffect(() => {
    const newErrors: Partial<ProfileErrors> = {};

    if (!name.trim()) {
      newErrors.name = t('common.nameRequired');
    } else if (name.length < 2 || name.length > 45) {
      newErrors.name = t('common.nameInvalid');
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
      newErrors.name = t('common.nameInvalid');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = t('common.emailRequired');
    } else if (!emailRegex.test(email)) {
      newErrors.email = t('common.emailInvalid');
    }

    setErrors({
      name: newErrors.name ?? '',
      email: newErrors.email ?? '',
    });
  }, [name, email, t, setErrors]);

  const handleSave = async () => {
    if (errors.name || errors.email || !name.trim() || !email.trim()) {
      Alert.alert(t('profile.error'), t('profile.fillAllFields'));
      return;
    }

    try {
      await updateProfile({ name: name.trim(), email: email.trim() });
      navigation.goBack();
    } catch {
      Alert.alert(t('profile.error'), t('profile.updateFailed'));
    }
  };

  const containerStyle = { paddingTop: insets.top };
  const scrollContentStyle = { paddingBottom: insets.bottom + SizeTokens.xl };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <ThemedView style={[styles.container, containerStyle]}>
      <ThemedView style={styles.header}>
        <Pressable onPress={handleGoBack} style={styles.closeButton}>
          <AntDesign name="close" size={SizeTokens.xxl} color={themeColors.text} />
        </Pressable>
        <ThemedText type="title" style={styles.title}>
          {t('profile.editProfile')}
        </ThemedText>
        <ThemedView style={styles.placeholder} />
      </ThemedView>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.content, scrollContentStyle]}
      >
        <Input
          text={t('common.name')}
          value={name}
          onChangeText={setName}
          placeholder={t('common.placeholderName')}
          autoCapitalize="words"
        />
        {errors.name && <Error message={errors.name} />}

        <Input
          text={t('common.email')}
          value={email}
          onChangeText={setEmail}
          placeholder={t('common.placeholderEmail')}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errors.email && <Error message={errors.email} />}

        <Button
          text={t('profile.save')}
          onPress={handleSave}
          disabled={loading}
          style={styles.saveButton}
        />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SizeTokens.lg,
    paddingVertical: SizeTokens.md,
    borderBottomWidth: SizeTokens.thin,
  },
  closeButton: {
    padding: SizeTokens.sm,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: SizeTokens.xxl + SizeTokens.sm * 2,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SizeTokens.md,
    paddingTop: SizeTokens.lg,
  },
  saveButton: {
    marginTop: SizeTokens.xl,
  },
});
