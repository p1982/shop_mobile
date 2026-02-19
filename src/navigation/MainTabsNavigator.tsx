import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '@/screens/main/HomeScreen';
import ExploreScreen from '@/screens/main/ExploreScreen';
import CategoriesScreen from '@/screens/main/CategoriesScreen';
import ProductsScreen from '@/screens/main/ProductsScreen';
import ProductDetailScreen from '@/screens/main/ProductDetailScreen';
import FavoritesScreen from '@/screens/main/FavoritesScreen';
import SettingsScreen from '@/screens/main/SettingsScreen';
import SigninScreen from '@/screens/auth/SigninScreen';
import SignupScreen from '@/screens/auth/SignupScreen';
import { MainTabsParamList } from './types';
import { HeaderWithScreenTitle } from './HeaderWithScreenTitle';
import { BottomTabs } from './BottomTabs';
import { SizeTokens } from '@/constants/theme';
import { ThemedView } from '@/components/themed-view';

const Stack = createNativeStackNavigator<MainTabsParamList>();

/**
 * MainNavigator - The primary navigation stack for authenticated users. / Основний навігаційний стек для авторизованих користувачів.
 * It includes the bottom tab bar and all main functional screens. / Включає нижню панель вкладок та всі основні функціональні екрани.
 */
export default function MainNavigator() {
  const insets = useSafeAreaInsets();
  const contentPaddingBottom = SizeTokens.bottomTabBarHeight + insets.bottom;

  return (
    <ThemedView style={styles.container}>
      <Stack.Navigator
        screenOptions={{
          headerShown: true,
          header: () => <HeaderWithScreenTitle />,
          headerTransparent: true,
          contentStyle: { backgroundColor: 'transparent', paddingBottom: contentPaddingBottom },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Explore" component={ExploreScreen} />
        <Stack.Screen name="Categories" component={CategoriesScreen} />
        <Stack.Screen name="Products" component={ProductsScreen} />
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
        <Stack.Screen name="Favorites" component={FavoritesScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Signin" component={SigninScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
      </Stack.Navigator>
      <BottomTabs />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
