import { useNavigation, useRoute, NavigationProp } from '@react-navigation/native';
import { View, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { MainTabsParamList } from '@/navigation/types';
import { useTranslation } from '@/localization/useTranslation';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type RouteName = keyof MainTabsParamList;

const titleKeys: Record<string, string> = {
  Home: 'tabs.home',
  Explore: 'tabs.search',
  Categories: 'tabs.categories',
  Products: 'products.title',
  ProductDetail: 'productDetail.title',
  Favorites: 'tabs.favorites',
  Settings: 'tabs.settings',
};

export function HeaderWithScreenTitle() {
  const navigation = useNavigation<NavigationProp<MainTabsParamList>>();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const routeName = route.name as RouteName;
  const title = routeName === 'Home' ? '' : t(titleKeys[routeName] ?? routeName);
  const showBack = routeName === 'ProductDetail';
  const showTitle = routeName !== 'Home';

  const wrapperStyle = { paddingTop: insets.top };

  const onBack = () => {
    navigation.goBack();
  };

  return (
    <ThemedView
      lightColor="transparent"
      darkColor="transparent"
      style={[styles.wrapper, wrapperStyle]}
    >
      <View style={styles.row}>
        {showBack && (
          <Pressable
            onPress={onBack}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            hitSlop={SizeTokens.sm}
          >
            <MaterialIcons name="arrow-back" size={SizeTokens.xxl} color={colors.text} />
          </Pressable>
        )}
        {!showBack && <View style={styles.backPlaceholder} />}
        {showTitle && (
          <ThemedText type="defaultSemiBold" style={styles.title} numberOfLines={1}>
            {title}
          </ThemedText>
        )}
        {!showTitle && <View style={styles.title} />}
        <View style={styles.backPlaceholder} />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: SizeTokens.sm,
    paddingBottom: SizeTokens.sm,
    minHeight: SizeTokens.headerTitleBarHeight,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: SizeTokens.xs,
  },
  backPlaceholder: {
    width: SizeTokens.xxl + SizeTokens.xs * 2,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  pressed: {
    opacity: SizeTokens.opacityPressed,
  },
});
