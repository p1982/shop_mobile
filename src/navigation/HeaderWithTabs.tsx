import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedView } from '@/components/themed-view';
import TopTabs from '@/components/TopTabs/TopTabs';

export function HeaderWithTabs() {
  const insets = useSafeAreaInsets();
  const containerStyle = { paddingTop: insets.top };

  return (
    <ThemedView style={[styles.container, containerStyle]}>
      <TopTabs />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {},
});
