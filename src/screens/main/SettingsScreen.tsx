import { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, Pressable, Alert, Image, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import AntDesign from '@expo/vector-icons/AntDesign';

import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { SizeTokens, Colors } from '@/constants/theme';
import { getAbsolutePhotoUrl } from '@/constants/constants';
import { useTranslation } from '@/localization/useTranslation';
import Button from '@/components/Button/Button';
import useUserStore from '@/store/user/user.store';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LoaderOverlay } from '@/components/Overlay/LoaderOverlay';
import { RootStackParamList } from '@/navigation/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const paddingTop = insets.top + SizeTokens.headerTitleBarHeight + SizeTokens.md;
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  const { user, fetchProfile, logout, uploadPhoto, loading } = useUserStore();
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoKey] = useState(0);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleLogout = () => {
    Alert.alert(t('profile.logoutConfirm'), t('profile.logoutMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('logout.logout'),
        style: 'destructive',
        onPress: async () => {
          await logout();
        },
      },
    ]);
  };

  const handlePickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(t('profile.error'), t('profile.permissionDenied'));
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled || !result.assets[0]) {
        return;
      }

      setUploadingPhoto(true);
      try {
        await uploadPhoto(result.assets[0].uri);
      } catch (error) {
        console.error('Failed to upload photo:', error);
        Alert.alert(t('profile.error'), t('profile.uploadFailed'));
      } finally {
        setUploadingPhoto(false);
      }
    } catch (error) {
      console.error('Failed to pick image:', error);
      Alert.alert(t('profile.error'), t('profile.uploadFailed'));
      setUploadingPhoto(false);
    }
  };

  const handleEditProfile = () => {
    navigation.navigate('ProfileModal');
  };

  const photoStyle = { borderColor: themeColors.gray };
  const photoPlaceholderStyle = {
    backgroundColor: themeColors.gray,
    borderColor: themeColors.gray,
  };
  const photoOverlayStyle = {
    backgroundColor: themeColors.overlayBackground,
    borderColor: themeColors.white,
  };
  const scrollContentStyle = { paddingBottom: insets.bottom + SizeTokens.xl };

  return (
    <ThemedView style={[styles.container, { paddingTop }]}>
      <LoaderOverlay visible={loading} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.content, scrollContentStyle]}
      >
        <ThemedView style={styles.profileSection}>
          <Pressable
            onPress={handlePickImage}
            disabled={uploadingPhoto || loading}
            style={styles.photoContainer}
          >
            {uploadingPhoto && (
              <ThemedView style={[styles.photoPlaceholder, photoPlaceholderStyle]}>
                <ActivityIndicator size="large" color={themeColors.white} />
              </ThemedView>
            )}

            {!uploadingPhoto && user?.photoUrl && (
              <Image
                key={`${user.photoUrl}-${photoKey}`}
                source={{
                  uri: `${getAbsolutePhotoUrl(user.photoUrl) ?? user.photoUrl}${
                    user.photoUrl.includes('?') ? '&' : '?'
                  }t=${photoKey}`,
                }}
                style={[styles.photo, photoStyle]}
              />
            )}

            {!uploadingPhoto && !user?.photoUrl && (
              <ThemedView style={[styles.photoPlaceholder, photoPlaceholderStyle]}>
                <AntDesign name="user" size={SizeTokens.xxxxxl} color={themeColors.white} />
              </ThemedView>
            )}

            <ThemedView style={[styles.photoOverlay, photoOverlayStyle]}>
              <AntDesign name="camera" size={SizeTokens.xxl} color={themeColors.white} />
            </ThemedView>
          </Pressable>

          <ThemedText type="title" style={styles.name}>
            {user?.name && user.name}
            {!user?.name && t('profile.noName')}
          </ThemedText>
          <ThemedText style={styles.email}>{user?.email || ''}</ThemedText>
        </ThemedView>

        <ThemedView style={styles.actionsSection}>
          <Button
            text={t('profile.editProfile')}
            onPress={handleEditProfile}
            disabled={loading}
            style={styles.button}
          />

          <LanguageSwitcher />

          <Button
            text={t('logout.logout')}
            onPress={handleLogout}
            variant="outline"
            disabled={loading}
            style={styles.button}
          />
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SizeTokens.sm,
    paddingVertical: SizeTokens.xl,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SizeTokens.md,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: SizeTokens.xl,
  },
  photoContainer: {
    position: 'relative',
    marginBottom: SizeTokens.lg,
  },
  photo: {
    width: SizeTokens.xxxxxl * 2,
    height: SizeTokens.xxxxxl * 2,
    borderRadius: SizeTokens.xxxxxl,
    borderWidth: SizeTokens.borderWidthMedium,
  },
  photoPlaceholder: {
    width: SizeTokens.xxxxxl * 2,
    height: SizeTokens.xxxxxl * 2,
    borderRadius: SizeTokens.xxxxxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: SizeTokens.borderWidthMedium,
  },
  photoOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: SizeTokens.xxxl,
    height: SizeTokens.xxxl,
    borderRadius: SizeTokens.xxxl / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: SizeTokens.borderWidthMedium,
  },
  name: {
    marginBottom: SizeTokens.xs,
    textAlign: 'center',
  },
  email: {
    textAlign: 'center',
    opacity: 0.7,
  },
  actionsSection: {
    gap: SizeTokens.md,
  },
  button: {
    width: '100%',
  },
});
