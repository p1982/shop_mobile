import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { MotiView } from 'moti';
import { FadeOut, FadeInDown } from 'react-native-reanimated';
import * as icons from 'lucide-react-native/icons';
import { AnimatedThemedView } from '@/components/themed-view';
import { Colors, SizeTokens } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AnimatedThemedText } from '@/components/themed-text';

export type IconNames = keyof typeof icons;

type TabItem = {
  icon: IconNames;
  label: string;
};

type TabsProps = {
  data: TabItem[];
  selectedIndex: number;
  activeColor?: string;
  inactiveColor?: string;
  activeBackgroundColor?: string;
  inactiveBackgroundColor?: string;
  onChange: (index: number) => void;
};

const iconMap = icons as Record<IconNames, React.ComponentType<{ size?: number; color?: string }>>;

type IconProps = {
  name: IconNames;
  size: number;
  animate?: { color: string };
};

const Icon = ({ name, size, animate }: IconProps) => {
  const iconNameWithSuffix = `${name}Icon` as IconNames;
  const iconNameWithoutSuffix = name as IconNames;

  const IconFromMap = iconMap[iconNameWithSuffix] || iconMap[iconNameWithoutSuffix];

  if (!IconFromMap) {
    console.warn(
      `Icon "${name}" not found in iconMap. Tried: "${iconNameWithSuffix}" and "${iconNameWithoutSuffix}"`,
    );
    return null;
  }

  const DirectIcon = IconFromMap as React.ComponentType<{ size?: number; color?: string }>;
  return <DirectIcon size={size} color={animate?.color} />;
};

/**
 * Tabs - A customizable bottom tab numeric navigation component with animations.
 * @param data - Array of tab items (icon and label).
 * @param selectedIndex - Index of the currently active tab.
 * @param activeColor - Custom color for the active tab state.
 * @param inactiveColor - Custom color for the inactive tab state.
 * @param onChange - Callback fired when a tab is selected.
 */
const Tabs = ({
  data,
  selectedIndex,
  activeColor,
  inactiveColor,
  activeBackgroundColor,
  inactiveBackgroundColor,
  onChange,
}: TabsProps) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const active = activeColor ?? colors.tabIconSelected;
  const inactive = inactiveColor ?? colors.tabIconDefault;

  const motiViewStyle = { flex: 1 };

  const getLabelStyle = (isSelected: boolean) => ({
    fontSize: 10,
    fontWeight: '600' as const,
    color: isSelected ? active : inactive,
  });

  return (
    <AnimatedThemedView style={styles.container}>
      {data.map((item, index) => {
        const isSelected = index === selectedIndex;
        const labelStyle = getLabelStyle(isSelected);

        const handlePress = () => {
          onChange(index);
        };

        return (
          <MotiView key={index} style={[styles.motiView, motiViewStyle]}>
            <Pressable
              onPress={handlePress}
              style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
            >
              <Icon
                name={item.icon}
                size={SizeTokens.xxl}
                animate={{ color: isSelected ? active : inactive }}
              />
              <View style={styles.textContainer}>
                {isSelected && (
                  <AnimatedThemedText
                    type="default"
                    numberOfLines={1}
                    entering={FadeInDown.springify().damping(80).stiffness(200)}
                    exiting={FadeOut.springify().damping(80).stiffness(200)}
                    style={[styles.label, labelStyle]}
                  >
                    {item.label}
                  </AnimatedThemedText>
                )}
              </View>
            </Pressable>
          </MotiView>
        );
      })}
    </AnimatedThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SizeTokens.sm,
    paddingHorizontal: SizeTokens.md,
  },
  motiView: {},
  tab: {
    paddingVertical: SizeTokens.xs,
    paddingHorizontal: SizeTokens.sm,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 0,
  },
  textContainer: {
    height: SizeTokens.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {},
  pressed: {
    opacity: SizeTokens.opacityPressed,
  },
});

export default Tabs;
