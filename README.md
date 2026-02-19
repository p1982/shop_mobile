equired:
react-navigation
react-navigation-bottom-tabs
Expo Font
react native developer tools
Flatlist
ContextAPI
Functional Components
HOC components

optional:
RN Reanimated

# Shop Mobile 🛍️

Мобільний застосунок для покупок, розроблений на основі Expo та React Native. Вся кодова база супроводжується двомовною документацією JSDoc (англійською та українською).

## 🚀 Швидкий старт

### Встановлення

```bash
npm install
```

### Запуск

```bash
npm start
```

Виберіть платформу:

- `i` - iOS симулятор
- `a` - Android емулятор
- `w` - Веб-браузер

## 📚 Документація

### Для нових розробників

- **[DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md)** - Посібник для початківців та швидкий старт

### Основна документація

- **[DOCUMENTATION.md](./DOCUMENTATION.md)** - Повна документація проекту з архітектурою та описом всіх файлів

### Документація для розробників

- **[PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)** - Загальний огляд архітектури та технологій
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Детальна документація API сервісів та типів
- **[STORE_DOCUMENTATION.md](./STORE_DOCUMENTATION.md)** - Керування станом (Zustand)
- **[COMPONENT_DOCUMENTATION.md](./COMPONENT_DOCUMENTATION.md)** - Опис UI-компонентів та їхніх пропсів
- **[UTILS_DOCUMENTATION.md](./UTILS_DOCUMENTATION.md)** - Допоміжні функції та кастомні хуки

### За папками

- **[src/app/README.md](./src/app/README.md)** - Екрани додатку
- **[src/components/README.md](./src/components/README.md)** - React компоненти та їх використання
- **[COMPONENTS_LIST.md](./COMPONENTS_LIST.md)** - 📖 **ДЕТАЛЬНИЙ СПИСОК ВСІХ КОМПОНЕНТІВ з прикладами**
- **[src/hooks/README.md](./src/hooks/README.md)** - Custom React хуки (useColorScheme, useThemeColor)
- **[src/constants/README.md](./src/constants/README.md)** - Константи, кольори та система теми
- **[CONFIG.md](./CONFIG.md)** - Конфігурація проекту (TypeScript, ESLint, Expo)

## 📋 Основні команди

```bash
npm start              # Запустити застосунок
npm run ios            # iOS симулятор
npm run android        # Android емулятор
npm run web            # Веб-браузер
npm run format         # Форматування коду
npm run lint           # Перевірка ESLint
npm run lint:fix       # Автоматичне виправлення
npm run reset-project  # Скидання проекту
```

## 📁 Структура проекту

```
shop_mobile/
├── src/                  # Всі вихідні файли
│   ├── app/              # Екрани додатку
│   ├── components/       # React компоненти
│   ├── navigation/       # Навігація (React Navigation)
│   ├── hooks/           # Custom React хуки
│   ├── constants/       # Константи та тема
│   ├── api/             # API клієнт та сервіси
│   ├── store/           # State management (Zustand)
│   ├── config/          # Конфігурація
│   ├── localization/    # Інтернаціоналізація
│   ├── storage/         # Локальне сховище
│   ├── utils/          # Утиліти
│   └── interfaces/     # TypeScript інтерфейси
├── assets/              # Зображення та файли
└── scripts/            # Допоміжні скрипти
```

## 🎨 Технологічні стеки

- **Framework**: Expo & React Native
- **Навігація**: React Navigation (Native Stack, Bottom Tabs)
- **Типізація**: TypeScript
- **State Management**: Zustand
- **Лінтинг**: ESLint
- **Форматування**: Prettier
- **Анімації**: React Native Reanimated

## 🔗 Корисні посилання

- [Expo Документація](https://docs.expo.dev/)
- [React Native Документація](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Expo Router](https://docs.expo.dev/router/introduction/)

## 💡 Основні особливості

- ✅ Підтримка світлої та темної теми
- ✅ Cross-platform (iOS, Android, Web)
- ✅ Файлова маршрутизація (як Next.js)
- ✅ TypeScript для статичної типізації
- ✅ Красивий дизайн з Expo компонентами

## 📦 Залежності

Дивіться [package.json](./package.json) для повного списку залежностей.

Основні:

- expo
- react-native
- @react-navigation/native
- @react-navigation/native-stack
- @react-navigation/bottom-tabs
- react-native-reanimated
- zustand

---

**Остання оновлення**: January 2026
**Версія**: 1.0.0
**Статус**: В розробці
