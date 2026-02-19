import '@/config/reactotron';
import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import '@/localization';

import { useColorScheme } from '@/hooks/use-color-scheme';
import ScreenBackground from '@/components/ScreenBackground';
import { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { useFontScheme } from '@/hooks/use-fonts';
import RootNavigator from '@/navigation/RootNavigator';
import { navigationRef } from '@/navigation/navigationRef';
import useUserStore from '@/store/user/user.store';
import { ApiErrorToast } from '@/components/ApiErrorToast';
import { useApiErrorStore } from '@/store/error/apiError.store';

SplashScreen.preventAutoHideAsync();

LogBox.ignoreAllLogs(true);

declare const ErrorUtils: {
  getGlobalHandler: () => ((error: Error, isFatal?: boolean) => void) | undefined;
  setGlobalHandler: (handler: (error: Error, isFatal?: boolean) => void) => void;
};

try {
  if (typeof ErrorUtils !== 'undefined') {
    ErrorUtils.setGlobalHandler((error: Error, isFatal?: boolean) => {
      useApiErrorStore.getState().setError(error.message || 'An unexpected error occurred');
    });
  }
} catch {}

export default function App() {
  const colorScheme = useColorScheme();
  const fontsLoaded = useFontScheme();
  const { isInitialized, checkAuth } = useUserStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (fontsLoaded && isInitialized) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, isInitialized]);

  if (!fontsLoaded || !isInitialized) {
    return null;
  }

  const theme = {
    ...(colorScheme === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(colorScheme === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      background: 'transparent',
    },
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={theme}>
        <SafeAreaProvider>
          <KeyboardProvider>
            <ScreenBackground>
              <NavigationContainer ref={navigationRef} theme={theme}>
                <RootNavigator />
                <StatusBar style="auto" />
              </NavigationContainer>
              <ApiErrorToast />
            </ScreenBackground>
          </KeyboardProvider>
        </SafeAreaProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
