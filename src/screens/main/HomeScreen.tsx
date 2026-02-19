import { useEffect, useMemo } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Marquee } from '@animatereactnative/marquee';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { LoaderOverlay } from '@/components/Overlay/LoaderOverlay';
import { SliderItem, SLIDER_ITEM_HEIGHT } from '@/components/SliderItem';
import { useTranslation } from '@/localization/useTranslation';
import { SizeTokens } from '@/constants/theme';
import type { MainTabsParamList } from '@/navigation/types';
import { useProductsStore } from '@/store/products/products.store';
import { useHomeStore } from '@/store/home/home.store';
import { getAbsoluteImageUrl } from '@/utils/url';

/**
 * HomeScreen - The landing page of the application for authenticated users. / Початкова сторінка додатка для авторизованих користувачів.
 * Displays a featured products slider with automatic rotation. / Відображає слайдер популярних товарів з автоматичною ротацією.
 */
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<MainTabsParamList>>();
  const paddingTop = insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.md;
  const { t } = useTranslation();
  const latestProductsById = useProductsStore((state) => state.latestProductsById);
  const latestProductIds = useProductsStore((state) => state.latestProductIds);
  const latestIsLoading = useProductsStore((state) => state.latestIsLoading);
  const fetchLatest = useProductsStore((state) => state.fetchLatest);

  const activeIndex = useHomeStore((state) => state.activeIndex);
  const setActiveIndex = useHomeStore((state) => state.setActiveIndex);

  const latestProducts = useMemo(
    () => latestProductIds.map((id) => latestProductsById[id]).filter(Boolean),
    [latestProductIds, latestProductsById],
  );

  useEffect(() => {
    fetchLatest();
  }, [fetchLatest]);

  useEffect(() => {
    setActiveIndex(0);
  }, [latestProductIds.length, setActiveIndex]);

  useEffect(() => {
    if (!latestProductIds.length) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        if (!latestProductIds.length) return 0;
        return (prev + 1) % latestProductIds.length;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [latestProductIds.length, setActiveIndex]);

  const activeProduct = !!latestProducts.length
    ? latestProducts[activeIndex % latestProducts.length]
    : undefined;
  const backgroundUri = activeProduct ? getAbsoluteImageUrl(activeProduct.imageUrl) : undefined;

  return (
    <View style={styles.root}>
      {backgroundUri && (
        <Image source={{ uri: backgroundUri }} style={styles.backgroundImage} blurRadius={30} />
      )}
      <ThemedView style={[styles.container, styles.contentOverlay, { paddingTop }]}>
        <LoaderOverlay visible={latestIsLoading && !latestProductIds.length} />
        <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
          {t('home.latestProducts')}
        </ThemedText>
        {!latestProductIds.length && !latestIsLoading && (
          <ThemedText style={styles.empty}>{t('products.empty')}</ThemedText>
        )}
        {!!latestProductIds.length && (
          <View style={[styles.sliderWrapper, { height: SLIDER_ITEM_HEIGHT }]}>
            <Marquee spacing={SizeTokens.md} speed={0.8} style={styles.marquee}>
              <View style={styles.sliderItemsContainer}>
                {latestProducts.map((item) => (
                  <SliderItem
                    key={item.id}
                    item={item}
                    onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
                  />
                ))}
              </View>
            </Marquee>
          </View>
        )}
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: SizeTokens.lg,
  },
  contentOverlay: {
    backgroundColor: 'transparent',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: 'cover',
  },
  sliderItemsContainer: {
    flexDirection: 'row',
    gap: SizeTokens.sm,
  },
  sectionTitle: {
    marginBottom: SizeTokens.md,
  },
  empty: {
    textAlign: 'center',
    marginTop: SizeTokens.xl,
  },
  sliderWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  marquee: {
    flex: 1,
    width: '100%',
  },
});
