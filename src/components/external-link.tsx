import { Pressable, StyleSheet } from 'react-native';
import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { type ComponentProps } from 'react';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  href: string;
  children: React.ReactNode;
} & Omit<ComponentProps<typeof Pressable>, 'onPress'>;

/**
 * ExternalLink - A component that opens an external URL using the system's web browser.
 * It handles differences between native (Expo Web Browser) and web platforms.
 * @param href - The absolute URL to open.
 * @param children - The label or element that triggers the link.
 */
export function ExternalLink({ href, children, ...rest }: Props) {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const handlePress = async () => {
    if (process.env.EXPO_OS !== 'web') {
      await openBrowserAsync(href, {
        presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
      });
    } else {
      window.open(href, '_blank');
    }
  };

  return (
    <Pressable onPress={handlePress} {...rest}>
      {typeof children === 'string' && (
        <ThemedText type="link" style={[styles.link, { color: themeColors.link }]}>
          {children}
        </ThemedText>
      )}
      {typeof children !== 'string' && children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: {
    textDecorationLine: 'underline',
  },
});
