import { useState } from 'react';
import { StyleSheet, Image } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthStackParamList } from '@/navigation/types';
import Button from '@/components/Button/Button';
import { Input, Checkbox, PasswordIcon } from '@/components/Input';
import { useTranslation } from '@/localization/useTranslation';
import useUserStore from '@/store/user/user.store';
import { useAuthFormsStore } from '@/store/auth/authForms.store';
import { SizeTokens, Colors } from '@/constants/theme';
import { LoaderOverlay } from '@/components/Overlay/LoaderOverlay';
import { Error } from '@/components/Error';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Navigation = NavigationProp<AuthStackParamList>;

/**
 * SignupScreen - Handles new user registration. / Обробляє реєстрацію нових користувачів.
 * Collects name, email, and password, handles validation, and requires agreement to terms. / Збирає ім'я, email та пароль, обробляє валідацію та вимагає згоди з умовами.
 */
const SignupScreen = () => {
  const navigation = useNavigation<Navigation>();
  const insets = useSafeAreaInsets();
  const { fetchSignup, loading } = useUserStore();
  const {
    signupName,
    signupEmail,
    signupPassword,
    signupConfirmPassword,
    signupIsAgree,
    signupErrors,
    signupIsSubmitting,
    setSignupName,
    setSignupEmail,
    setSignupPassword,
    setSignupConfirmPassword,
    setSignupAgree,
    setSignupSubmitting,
    resetSignup,
  } = useAuthFormsStore();
  const { t } = useTranslation();
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const contentPaddingTop = insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.xs;

  const handleSignup = async () => {
    setSignupSubmitting(true);

    if (
      signupErrors.name ||
      signupErrors.email ||
      signupErrors.password ||
      signupErrors.confirmPassword ||
      signupErrors.agree
    ) {
      setSignupSubmitting(false);
      return;
    }

    await fetchSignup({ name: signupName, email: signupEmail, password: signupPassword });
    resetSignup();
    setSignupSubmitting(false);
  };

  const scrollViewStyle = { backgroundColor: 'transparent' };
  const scrollContentStyle = {
    paddingTop: contentPaddingTop,
    paddingBottom: SizeTokens.xxxxl * 3,
  };
  const titleStyle = { fontSize: SizeTokens.xxl };
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const handleNavigateToSignin = () => {
    navigation.navigate('Signin');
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
          {t('signup.title')}
        </ThemedText>
        <Input
          placeholder={t('common.placeholderName')}
          value={signupName}
          onChangeText={setSignupName}
          text={t('common.name')}
        />
        {signupErrors.name && signupIsSubmitting && <Error message={signupErrors.name} />}
        <Input
          placeholder={t('common.placeholderEmail')}
          value={signupEmail}
          onChangeText={setSignupEmail}
          text={t('common.email')}
        />
        {signupErrors.email && signupIsSubmitting && <Error message={signupErrors.email} />}
        <Input
          placeholder={t('common.placeholderPassword')}
          value={signupPassword}
          onChangeText={setSignupPassword}
          text={t('common.password')}
          isPassword={!isPasswordVisible}
          rightIcon={
            <PasswordIcon
              isVisible={isPasswordVisible}
              onToggle={() => setPasswordVisible((prev) => !prev)}
            />
          }
        />
        {signupErrors.password && signupIsSubmitting && <Error message={signupErrors.password} />}
        <Input
          placeholder={t('common.placeholderConfirmPassword')}
          value={signupConfirmPassword}
          onChangeText={setSignupConfirmPassword}
          text={t('common.confirmPassword')}
          isPassword={!isConfirmPasswordVisible}
          rightIcon={
            <PasswordIcon
              isVisible={isConfirmPasswordVisible}
              onToggle={() => setConfirmPasswordVisible((prev) => !prev)}
            />
          }
        />
        {signupErrors.confirmPassword && signupIsSubmitting && (
          <Error message={signupErrors.confirmPassword} />
        )}
        <Checkbox text={t('common.agree')} checked={signupIsAgree} onChange={setSignupAgree} />
        {signupErrors.agree && signupIsSubmitting && <Error message={signupErrors.agree} />}
        <ThemedView style={styles.buttonContainer}>
          <Button
            text={t('common.ok')}
            onPress={handleSignup}
            variant="primary"
            style={styles.fullWidthButton}
          />
        </ThemedView>
        <ThemedView style={styles.footer}>
          <ThemedText
            style={[styles.footerText, { fontSize: SizeTokens.lg, color: themeColors.text }]}
          >
            {t('signup.text')}
          </ThemedText>
          <Button
            text={t('signup.loginButton')}
            onPress={handleNavigateToSignin}
            variant="primary"
            style={styles.loginButton}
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
  loginButton: {
    marginTop: SizeTokens.sm,
  },
});

export default SignupScreen;
