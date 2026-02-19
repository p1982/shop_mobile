import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainNavigator from './MainTabsNavigator';
import AuthNavigator from './AuthStackNavigator';
import ModalScreen from '@/screens/ModalScreen';
import ProfileModal from '@/screens/main/ProfileModal';
import { RootStackParamList } from './types';
import { Flows } from './flows';
import useUserStore from '@/store/user/user.store';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * RootNavigator - The top-level navigator that switches between Auth and Main flows / Навігатор верхнього рівня, який перемикає між потоками Auth та Main
 * based on the user's authentication status. / на основі статусу автентифікації користувача.
 */
export default function RootNavigator() {
  const { accessToken } = useUserStore();
  const isAuthenticated = !!accessToken;

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: 'transparent' },
        headerTransparent: true,
        animation: 'slide_from_right',
      }}
    >
      {isAuthenticated && <Stack.Screen name={Flows.MainFlow} component={MainNavigator} />}
      {!isAuthenticated && <Stack.Screen name={Flows.AuthFlow} component={AuthNavigator} />}
      <Stack.Screen
        name="Modal"
        component={ModalScreen}
        options={{
          presentation: 'modal',
        }}
      />
      <Stack.Screen
        name="ProfileModal"
        component={ProfileModal}
        options={{
          presentation: 'modal',
        }}
      />
    </Stack.Navigator>
  );
}
