import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SigninScreen from '@/screens/auth/SigninScreen';
import SignupScreen from '@/screens/auth/SignupScreen';
import { AuthStackParamList } from './types';
import { BottomTabs } from './BottomTabs';
import { SizeTokens } from '@/constants/theme';
import { ThemedView } from '@/components/themed-view';

const Stack = createNativeStackNavigator<AuthStackParamList>();

/**
 * AuthNavigator - Navigation stack for unauthenticated users. / Навігаційний стек для неавторизованих користувачів.
 * Focuses on Sign-in and Sign-up processes. / Зосереджений на процесах входу та реєстрації.
 */
export default function AuthNavigator() {
  const insets = useSafeAreaInsets();
  const contentPaddingBottom = SizeTokens.bottomTabBarHeight + insets.bottom;

  return (
    <ThemedView style={styles.container}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: 'transparent', paddingBottom: contentPaddingBottom },
        }}
      >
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
