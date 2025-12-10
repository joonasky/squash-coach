import { Image, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Colors } from '@/constants/Colors';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function SettingsScreen() {
  const { t } = useTranslation();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: Colors.light.secondary, dark: Colors.dark.secondary }}
      headerImage={
      <Image
        source={require('@/assets/images/icon.png')}
        style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
      />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">{t('settings')}</ThemedText>
      </ThemedView>
      
      <LanguageSwitcher />
      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  card: {
    marginTop: 12,
  },
  button: {
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
