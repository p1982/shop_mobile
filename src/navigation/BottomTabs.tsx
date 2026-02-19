import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useNavigation,
  NavigationProp,
  useNavigationState,
  NavigationState,
} from '@react-navigation/native';
import Tabs, { IconNames } from '@/components/Tabs/Tabs';
import { MainTabsParamList, RootStackParamList } from '@/navigation/types';
import { SizeTokens } from '@/constants/theme';
import { ThemedView } from '@/components/themed-view';

import { Flows } from './flows';
import { useTranslation } from '@/localization/useTranslation';

const mainTabRoutes: (keyof MainTabsParamList)[] = [
  'Home',
  'Explore',
  'Categories',
  'Favorites',
  'Settings',
];

const tabIcons: Record<string, string> = {
  Home: 'House',
  Explore: 'LayoutGrid',
  Categories: 'Grid3x3',
  Favorites: 'Heart',
  Settings: 'Settings',
};

export function BottomTabs() {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();

  const currentRouteName = useNavigationState((state) => {
    const currentRoute = state.routes[state.index];

    if (!currentRoute) return undefined;

    const nestedState = (currentRoute as { state?: NavigationState }).state;

    if (!nestedState?.routes) {
      return currentRoute.name;
    }

    return nestedState.routes[nestedState.index]?.name;
  });

  const flowName = useNavigationState((state) => {
    return state.routes[state.index]?.name as Flows | undefined;
  });

  const isAuthFlow = flowName === Flows.AuthFlow;

  if (isAuthFlow) {
    return null;
  }

  const tabRoutes = mainTabRoutes;

  const selectedIndex = tabRoutes.findIndex((route) => route === currentRouteName);

  const handleTabChange = (index: number) => {
    const routeName = tabRoutes[index];

    if (routeName) {
      navigation.navigate(Flows.MainFlow, { screen: routeName as keyof MainTabsParamList });
    }
  };

  const labels: Record<string, string> = {
    Home: t('tabs.home'),
    Explore: t('tabs.search'),
    Categories: t('tabs.categories'),
    Favorites: t('tabs.favorites'),
    Settings: t('tabs.settings'),
  };

  const tabsData = tabRoutes.map((routeName) => ({
    icon: tabIcons[routeName as string] as IconNames,
    label: labels[routeName as string],
  }));

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom }]}>
      <ThemedView style={styles.container} lightColor="transparent" darkColor="transparent">
        <Tabs
          data={tabsData}
          selectedIndex={selectedIndex >= 0 ? selectedIndex : 0}
          onChange={handleTabChange}
        />
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: SizeTokens.bottomTabBarHeight,
    zIndex: 10,
  },
  container: {
    flex: 1,
    paddingHorizontal: SizeTokens.md,
    paddingVertical: SizeTokens.sm,
    justifyContent: 'center',
  },
});
