import { create } from 'zustand';
import { i18n } from '@/localization/i18n';

/**
 * SigninFormState - State and actions for the sign-in form. / Стан та дії для форми входу.
 */
interface SigninFormState {
  /** User's email input / Ввід email користувача */
  signinEmail: string;
  /** User's password input / Ввід пароля користувача */
  signinPassword: string;
  /** Validation errors for the sign-in form / Помилки валідації для форми входу */
  signinErrors: {
    email: string;
    password: string;
  };
  /** Indicates if the sign-in form is currently being submitted / Вказує, чи форма входу зараз відправляється */
  signinIsSubmitting: boolean;
  /** Updates the sign-in email state and triggers validation / Оновлює стан email для входу та запускає валідацію */
  setSigninEmail: (email: string) => void;
  /** Updates the sign-in password state and triggers validation / Оновлює стан пароля для входу та запускає валідацію */
  setSigninPassword: (password: string) => void;
  /** Validates the current sign-in form inputs / Валідує поточні дані форми входу */
  validateSignin: () => void;
  /** Updates the submission status of the sign-in form / Оновлює статус відправки форми входу */
  setSigninSubmitting: (isSubmitting: boolean) => void;
  /** Resets the sign-in form state to initial values / Скидає стан форми входу до початкових значень */
  resetSignin: () => void;
}

/**
 * SignupFormState - State and actions for the sign-up form. / Стан та дії для форми реєстрації.
 */
interface SignupFormState {
  /** User's full name input / Ввід повного імені користувача */
  signupName: string;
  /** User's email input / Ввід email користувача */
  signupEmail: string;
  /** User's password input / Ввід пароля користувача */
  signupPassword: string;
  /** User's password confirmation input / Ввід підтвердження пароля користувача */
  signupConfirmPassword: string;
  /** Whether the user has agreed to terms / Чи погодився користувач з умовами */
  signupIsAgree: boolean;
  /** Validation errors for the sign-up form / Помилки валідації для форми реєстрації */
  signupErrors: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    agree: string;
  };
  /** Indicates if the sign-up form is currently being submitted / Вказує, чи форма реєстрації зараз відправляється */
  signupIsSubmitting: boolean;
  /** Updates the sign-up name and triggers validation / Оновлює ім'я для реєстрації та запускає валідацію */
  setSignupName: (name: string) => void;
  /** Updates the sign-up email and triggers validation / Оновлює email для реєстрації та запускає валідацію */
  setSignupEmail: (email: string) => void;
  /** Updates the sign-up password and triggers validation / Оновлює пароль для реєстрації та запускає валідацію */
  setSignupPassword: (password: string) => void;
  /** Updates the sign-up password confirmation and triggers validation / Оновлює підтвердження пароля для реєстрації та запускає валідацію */
  setSignupConfirmPassword: (confirmPassword: string) => void;
  /** Updates the terms agreement status and triggers validation / Оновлює статус згоди з умовами та запускає валідацію */
  setSignupAgree: (isAgree: boolean) => void;
  /** Validates the entire sign-up form / Валідує всю форму реєстрації */
  validateSignup: () => void;
  /** Updates the submission status of the sign-up form / Оновлює статус відправки форми реєстрації */
  setSignupSubmitting: (isSubmitting: boolean) => void;
  /** Resets the sign-up form state to initial values / Скидає стан форми реєстрації до початкових значень */
  resetSignup: () => void;
}

interface AuthFormsStore extends SigninFormState, SignupFormState {}

/**
 * useAuthFormsStore - Combined store for both sign-in and sign-up form states. / Комбіноване сховище для станів форм входу та реєстрації.
 */
export const useAuthFormsStore = create<AuthFormsStore>()((set, get) => ({
  signinEmail: '',
  signinPassword: '',
  signinErrors: {
    email: '',
    password: '',
  },
  signinIsSubmitting: false,

  signupName: '',
  signupEmail: '',
  signupPassword: '',
  signupConfirmPassword: '',
  signupIsAgree: false,
  signupErrors: {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: '',
  },
  signupIsSubmitting: false,

  setSigninEmail: (email: string) => {
    set({ signinEmail: email });
    get().validateSignin();
  },

  setSigninPassword: (password: string) => {
    set({ signinPassword: password });
    get().validateSignin();
  },

  validateSignin: () => {
    const { signinEmail, signinPassword } = get();
    const t = (key: string) => i18n.t(key);
    const newErrors: { email: string; password: string } = {
      email: '',
      password: '',
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!signinEmail.trim()) {
      newErrors.email = t('common.emailRequired');
    } else if (!emailRegex.test(signinEmail)) {
      newErrors.email = t('common.emailInvalid');
    }

    if (!signinPassword) {
      newErrors.password = t('common.passwordRequired');
    } else if (signinPassword.length < 6) {
      newErrors.password = t('common.passwordInvalid');
    }

    set({ signinErrors: newErrors });
  },

  setSigninSubmitting: (isSubmitting: boolean) => {
    set({ signinIsSubmitting: isSubmitting });
  },

  resetSignin: () => {
    set({
      signinEmail: '',
      signinPassword: '',
      signinErrors: {
        email: '',
        password: '',
      },
      signinIsSubmitting: false,
    });
  },

  setSignupName: (name: string) => {
    set({ signupName: name });
    get().validateSignup();
  },

  setSignupEmail: (email: string) => {
    set({ signupEmail: email });
    get().validateSignup();
  },

  setSignupPassword: (password: string) => {
    set({ signupPassword: password });
    get().validateSignup();
  },

  setSignupConfirmPassword: (confirmPassword: string) => {
    set({ signupConfirmPassword: confirmPassword });
    get().validateSignup();
  },

  setSignupAgree: (isAgree: boolean) => {
    set({ signupIsAgree: isAgree });
    get().validateSignup();
  },

  validateSignup: () => {
    const { signupName, signupEmail, signupPassword, signupConfirmPassword, signupIsAgree } = get();
    const t = (key: string) => i18n.t(key);
    const newErrors: {
      name: string;
      email: string;
      password: string;
      confirmPassword: string;
      agree: string;
    } = {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      agree: '',
    };

    if (!signupIsAgree) {
      newErrors.agree = t('common.agreeRequired');
    }

    if (!signupName.trim()) {
      newErrors.name = t('common.nameRequired');
    } else if (signupName.length < 2 || signupName.length > 45) {
      newErrors.name = t('common.nameInvalid');
    } else if (!/^[a-zA-Z\s]+$/.test(signupName)) {
      newErrors.name = t('common.nameInvalid');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!signupEmail.trim()) {
      newErrors.email = t('common.emailRequired');
    } else if (!emailRegex.test(signupEmail)) {
      newErrors.email = t('common.emailInvalid');
    }

    if (!signupPassword) {
      newErrors.password = t('common.passwordRequired');
    } else if (signupPassword.length < 6 || signupPassword.length > 255) {
      newErrors.password = t('common.passwordInvalid');
    } else if (!/^[a-zA-Z0-9]+$/.test(signupPassword)) {
      newErrors.password = t('common.passwordInvalid');
    } else if (
      signupName.trim() &&
      signupPassword.toLowerCase().includes(signupName.toLowerCase().trim())
    ) {
      newErrors.password = t('common.passwordContainsName');
    }

    if (!signupConfirmPassword) {
      newErrors.confirmPassword = t('common.confirmPasswordRequired');
    } else if (signupPassword !== signupConfirmPassword) {
      newErrors.confirmPassword = t('common.confirmPasswordMismatch');
    }

    set({ signupErrors: newErrors });
  },

  setSignupSubmitting: (isSubmitting: boolean) => {
    set({ signupIsSubmitting: isSubmitting });
  },

  resetSignup: () => {
    set({
      signupName: '',
      signupEmail: '',
      signupPassword: '',
      signupConfirmPassword: '',
      signupIsAgree: false,
      signupErrors: {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        agree: '',
      },
      signupIsSubmitting: false,
    });
  },
}));
