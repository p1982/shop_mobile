import { Pressable } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import { SizeTokens, Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface PasswordIconProps {
  isVisible: boolean;
  onToggle: () => void;
}

export const PasswordIcon = ({ isVisible, onToggle }: PasswordIconProps) => {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  return (
    <Pressable
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SizeTokens.xs,
      }}
      onPress={onToggle}
    >
      {isVisible ? (
        <AntDesign name="eye" size={SizeTokens.xxl} color={themeColors.text} />
      ) : (
        <AntDesign name="eye-invisible" size={SizeTokens.xxl} color={themeColors.text} />
      )}
    </Pressable>
  );
};
