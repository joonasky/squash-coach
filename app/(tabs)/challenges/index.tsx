import { StyleSheet, Image } from 'react-native';
import { PropsWithChildren } from 'react';
import { Link } from 'expo-router';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { NeonButton } from '@/components/ui/NeonButton';
import { NeonCard } from '@/components/ui/NeonCard';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function ChallengesScreen() {
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: Colors.light.secondary, dark: Colors.dark.secondary }}
      headerImage={
        <Image
          source={require('@/assets/images/icon.png')}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Challenges</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ChallengeLink title={"Volley"}/>
        <ChallengeLink title={"Drive"}/>
        <ChallengeLink title={"Cross"}/>
      </ThemedView>
    </ParallaxScrollView>
  );
}

export function ChallengeLink({ children, title }: PropsWithChildren & { title: string }) {
  return (
    <NeonCard glow="primary">
      <Link
        href={{ pathname: '/(tabs)/challenges/[id]', params: { id: title } }}
        asChild
      >
        <NeonButton title={title} variant="secondary" />
      </Link>
    </NeonCard>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  card: {
    marginBottom: 12,
  },
});
