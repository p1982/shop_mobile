import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from './types';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

type RouteParams<T extends keyof RootStackParamList> = RootStackParamList[T];

export function navigate<T extends keyof RootStackParamList>(
  name: T,
  params?: RouteParams<T> extends undefined ? undefined : RouteParams<T>,
) {
  if (navigationRef.isReady()) {
    (navigationRef as { navigate: (n: T, p?: RouteParams<T>) => void }).navigate(name, params);
  }
}

export function replace<T extends keyof RootStackParamList>(
  name: T,
  params?: RouteParams<T> extends undefined ? undefined : RouteParams<T>,
) {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name: name as keyof RootStackParamList, params }],
    });
  }
}
