import { useEffect, useMemo } from 'react';
import { StyleSheet, FlatList, ActivityIndicator, RefreshControl, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { MainTabsParamList } from '@/navigation/types';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCategoriesStore } from '@/store/categories/categories.store';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Input from '@/components/Input/Input';
import { useTranslation } from '@/localization/useTranslation';

const MIN_ITEMS_FOR_LIST = 1;

/**
 * CategoriesScreen - Displays a searchable list of all available product categories. / Відображає список усіх доступних категорій товарів з можливістю пошуку.
 * Tapping a category navigates the user to its specific products list. / Натискання на категорію перенаправляє користувача до відповідного списку товарів.
 */
export default function CategoriesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<MainTabsParamList>>();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const categoriesById = useCategoriesStore((state) => state.categoriesById);
  const categoryIds = useCategoriesStore((state) => state.categoryIds);
  const isLoading = useCategoriesStore((state) => state.isLoading);
  const fetchCategories = useCategoriesStore((state) => state.fetchCategories);
  const search = useCategoriesStore((state) => state.search);
  const setSearch = useCategoriesStore((state) => state.setSearch);
  const { t } = useTranslation();
  const paddingTop = insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.md;

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const onRefresh = () => {
    fetchCategories();
  };

  const cardStyle = { backgroundColor: colors.primaryAlpha };
  const listContainerStyle = { backgroundColor: 'transparent' };
  const listContentStyle = { backgroundColor: 'transparent' };

  const filteredCategoryIds = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return categoryIds;

    return categoryIds.filter((id) => {
      const category = categoriesById[id];
      if (!category) return false;
      return category.title.toLowerCase().includes(query);
    });
  }, [categoryIds, categoriesById, search]);

  const handleCategoryPress = (categoryId: number) => {
    navigation.navigate('Products', { categoryId });
  };

  return (
    <ThemedView style={[styles.container, { paddingTop }]}>
      {isLoading && categoryIds.length < MIN_ITEMS_FOR_LIST && (
        <ActivityIndicator size="large" style={styles.loader} />
      )}
      <Input
        text=""
        placeholder={t('tabs.search')}
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        autoCapitalize="none"
      />
      {!!categoryIds.length && (
        <FlatList
          data={filteredCategoryIds}
          keyExtractor={(id) => String(id)}
          style={[styles.listContainer, listContainerStyle]}
          contentContainerStyle={[styles.list, listContentStyle]}
          showsVerticalScrollIndicator={true}
          renderItem={({ item: id }) => {
            const category = categoriesById[id];

            if (!category) {
              return null;
            }

            return (
              <Pressable
                onPress={() => handleCategoryPress(category.id)}
                style={({ pressed }) => [styles.card, cardStyle, pressed && styles.cardPressed]}
              >
                <ThemedText type="defaultSemiBold">{category.title}</ThemedText>
              </Pressable>
            );
          }}
          refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh} />}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SizeTokens.lg,
  },
  listContainer: {
    flex: 1,
  },
  list: {
    paddingBottom: SizeTokens.xl,
  },
  card: {
    padding: SizeTokens.lg,
    marginBottom: SizeTokens.sm,
    borderRadius: SizeTokens.sm,
  },
  cardPressed: {
    opacity: SizeTokens.opacityPressed,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
});
