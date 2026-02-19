import { useState } from 'react';
import { StyleSheet, Image } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthStackParamList } from '@/navigation/types';
import Button from '@/components/Button/Button';
import { Input, PasswordIcon } from '@/components/Input';
import { useTranslation } from '@/localization/useTranslation';
import useUserStore from '@/store/user/user.store';
import { useAuthFormsStore } from '@/store/auth/authForms.store';
import { SizeTokens, Colors } from '@/constants/theme';
import { LoaderOverlay } from '@/components/Overlay/LoaderOverlay';
import { Error } from '@/components/Error';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';

/**
 * SigninScreen - Handles user authentication. / Обробляє автентифікацію користувачів.
 * Provides inputs for email and password, validation feedback, and navigation to registration. / Надає поля для введення email та пароля, зворотний зв'язок щодо валідації та можливість переходу до реєстрації.
 */
const SigninScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParamList>>();
  const insets = useSafeAreaInsets();
  const { fetchSignin, loading } = useUserStore();
  const {
    signinEmail,
    signinPassword,
    signinErrors,
    signinIsSubmitting,
    setSigninEmail,
    setSigninPassword,
    setSigninSubmitting,
    resetSignin,
  } = useAuthFormsStore();
  const { t } = useTranslation();
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const contentPaddingTop = insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.xs;

  const handleSignin = async () => {
    setSigninSubmitting(true);

    if (signinErrors.email || signinErrors.password) {
      setSigninSubmitting(false);
      return;
    }

    await fetchSignin({ email: signinEmail, password: signinPassword });
    resetSignin();
    setSigninSubmitting(false);
  };

  const scrollViewStyle = { backgroundColor: 'transparent' };
  const scrollContentStyle = {
    paddingTop: contentPaddingTop,
    paddingBottom: SizeTokens.xxxxl * 3,
  };
  const titleStyle = { fontSize: SizeTokens.xxl };
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const handleNavigateToSignup = () => {
    navigation.navigate('Signup');
  };

  return (
    <>
      <KeyboardAwareScrollView
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.scrollContent, scrollContentStyle]}
        style={scrollViewStyle}
        bottomOffset={100}
        extraKeyboardSpace={50}
      >
        <Image source={require('../../../assets/images/icon.png')} style={styles.logo} />
        <ThemedText type="title" style={[styles.title, titleStyle]}>
          {t('login.title')}
        </ThemedText>
        <Input
          placeholder={t('common.placeholderEmail')}
          value={signinEmail}
          onChangeText={setSigninEmail}
          text={t('common.email')}
        />
        {signinErrors.email && signinIsSubmitting && <Error message={signinErrors.email} />}
        <Input
          placeholder={t('common.placeholderPassword')}
          value={signinPassword}
          onChangeText={setSigninPassword}
          text={t('common.password')}
          isPassword={!isPasswordVisible}
          rightIcon={
            <PasswordIcon
              isVisible={isPasswordVisible}
              onToggle={() => setPasswordVisible((prev) => !prev)}
            />
          }
        />
        {signinErrors.password && signinIsSubmitting && <Error message={signinErrors.password} />}
        <ThemedView style={styles.buttonContainer}>
          <Button
            text={t('login.loginButton')}
            onPress={handleSignin}
            variant="primary"
            style={styles.fullWidthButton}
          />
        </ThemedView>
        <ThemedView style={styles.footer}>
          <ThemedText
            style={[styles.footerText, { fontSize: SizeTokens.lg, color: themeColors.text }]}
          >
            {t('login.text')}
          </ThemedText>
          <Button
            text={t('login.signupButton')}
            onPress={handleNavigateToSignup}
            variant="primary"
            style={styles.signupButton}
          />
        </ThemedView>
      </KeyboardAwareScrollView>
      <LoaderOverlay visible={loading} />
    </>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: SizeTokens.xxxxl,
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: SizeTokens.md,
  },
  logo: {
    width: SizeTokens.logoSmall,
    height: SizeTokens.logoSmall,
    alignSelf: 'center',
    marginBottom: SizeTokens.sm,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: SizeTokens.lg,
    marginTop: SizeTokens.lg,
  },
  fullWidthButton: {
    width: '100%',
  },
  footer: {
    marginTop: SizeTokens.xl,
    alignItems: 'center',
    gap: SizeTokens.md,
  },
  footerText: {
    fontWeight: '500',
    textAlign: 'center',
  },
  signupButton: {
    marginTop: SizeTokens.sm,
  },
});

export default SigninScreen;
