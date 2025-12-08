import { Image, StyleSheet } from 'react-native';
import { NeonButton } from '@/components/ui/NeonButton';
import { NeonCard } from '@/components/ui/NeonCard';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: Colors.light.secondary, dark: Colors.dark.secondary }}
      headerImage={
        <Image
          source={require('@/assets/images/splash-icon.png')}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Home</ThemedText>
      </ThemedView>
      <NeonCard glow="secondary" style={styles.card}>
        <ThemedText type="subtitle">You are on level 1</ThemedText>
        <ThemedText>4.5 / 5</ThemedText>
        <NeonButton title="Start Drill" variant="primary" style={styles.button} />
      </NeonCard>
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
