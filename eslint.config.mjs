import { defineConfig } from 'eslint/config';
import expoConfig from 'eslint-config-expo/flat.js';
import i18next from 'eslint-plugin-i18next';

export default defineConfig([
  expoConfig,

  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    plugins: {
      i18next,
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/no-explicit-any': 'error',

      'no-console': [
        'error',
        { allow: ['warn', 'error'] },
      ],

      // Ignore import/no-unresolved for native modules that eslint can't resolve
      'import/no-unresolved': [
        'error',
        {
          ignore: ['react-native-keyboard-controller'],
        },
      ],

      // 🔒 Заборона plain strings у UI
      'i18next/no-literal-string': [
        'error',
        {
          markupOnly: true,
          ignoreAttribute: [
            'testID',
            'accessibilityLabel',
            'placeholder',
          ],
          ignoreCallee: [
            'console.log',
            'console.warn',
            'console.error',
          ],
        },
      ],
    },
  },

  // ❗ Дозволяємо строки тут
  {
    files: [
      '**/*.test.{ts,tsx,js,jsx}',
      '**/*.spec.{ts,tsx,js,jsx}',
      '**/*.styles.{ts,tsx}',
      '**/localization/**',
      '**/*.config.{js,ts}',
    ],
    rules: {
      'i18next/no-literal-string': 'off',
    },
  },

  {
    ignores: ['dist/*'],
  },
]);
