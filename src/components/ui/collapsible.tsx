import { PropsWithChildren, useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

/**
 * Collapsible - A component that can be expanded or collapsed to show/hide children.
 * @param title - The label to display in the collapsible header.
 * @param children - The content to be revealed when expanded.
 */
export function Collapsible({ children, title }: PropsWithChildren & { title: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useColorScheme() ?? 'light';

  const iconStyle = {
    transform: [{ rotate: isOpen ? '90deg' : '0deg' }] as const,
  };

  const handleToggle = () => {
    setIsOpen((value) => !value);
  };

  return (
    <ThemedView>
      <TouchableOpacity style={styles.heading} onPress={handleToggle} activeOpacity={0.8}>
        <IconSymbol
          name="chevron.right"
          size={SizeTokens.iconSmall}
          weight="medium"
          color={theme === 'light' ? Colors.light.icon : Colors.dark.icon}
          style={[styles.icon, iconStyle]}
        />

        <ThemedText type="defaultSemiBold">{title}</ThemedText>
      </TouchableOpacity>
      {isOpen && <ThemedView style={styles.content}>{children}</ThemedView>}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SizeTokens.xsm,
  },
  content: {
    marginTop: SizeTokens.xsm,
    marginLeft: SizeTokens.xxl,
  },
  icon: {},
});
