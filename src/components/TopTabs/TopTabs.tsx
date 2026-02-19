import { useNavigation, useRoute, NavigationProp } from '@react-navigation/native';
import Tabs, { IconNames } from '@/components/Tabs/Tabs';
import { MainTabsParamList } from '@/navigation/types';

type TabRouteName =
  | 'Home'
  | 'Explore'
  | 'Categories'
  | 'Favorites'
  | 'Signin'
  | 'Signup'
  | 'Settings';
type Navigation = NavigationProp<MainTabsParamList>;

const tabRoutes: TabRouteName[] = [
  'Home',
  'Explore',
  'Categories',
  'Favorites',
  'Signin',
  'Signup',
  'Settings',
];

const tabIcons: Record<TabRouteName, string> = {
  Home: 'House',
  Explore: 'LayoutGrid',
  Categories: 'Grid3x3',
  Favorites: 'Star',
  Signin: 'LogIn',
  Signup: 'UserPlus',
  Settings: 'Settings',
};

const tabLabels: Record<TabRouteName, string> = {
  Home: 'Home',
  Explore: 'Products',
  Categories: 'Categories',
  Favorites: 'Favorites',
  Signin: 'Signin',
  Signup: 'Signup',
  Settings: 'Settings',
};

/**
 * TopTabs - A specialized navigation bar component designed for the top of the screen.
 * It automatically maps current navigation state to the active tab.
 */
export default function TopTabs() {
  const navigation = useNavigation<Navigation>();
  const route = useRoute();

  const currentRouteName = route.name as TabRouteName;
  const selectedIndex = tabRoutes.indexOf(currentRouteName);

  const handleTabChange = (index: number) => {
    const routeName = tabRoutes[index];

    if (routeName && routeName !== currentRouteName) {
      navigation.navigate(routeName as never);
    }
  };

  const tabsData = tabRoutes.map((routeName) => ({
    icon: tabIcons[routeName] as IconNames,
    label: tabLabels[routeName],
  }));

  return (
    <Tabs
      data={tabsData}
      selectedIndex={selectedIndex >= 0 ? selectedIndex : 0}
      onChange={handleTabChange}
    />
  );
}
