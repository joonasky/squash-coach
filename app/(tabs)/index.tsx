import { Image, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { NeonButton } from '@/components/ui/NeonButton';
import { NeonCard } from '@/components/ui/NeonCard';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { ScoreStorage } from '@/utils/scoreStorage';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { BadgeDisplay } from '@/components/Badge';

export default function HomeScreen() {
  const { t } = useTranslation();
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const [level, setLevel] = useState(1);
  const [progress, setProgress] = useState(0);
  const [averageScore, setAverageScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserStats();
  }, []);

  const loadUserStats = async () => {
    try {
      const avgScore = await ScoreStorage.getAverageScore();
      const levelData = ScoreStorage.getLevel(avgScore);
      
      setAverageScore(avgScore);
      setLevel(levelData.level);
      setProgress(levelData.progress);
    } catch (error) {
      console.error('Failed to load user stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartDrill = () => {
    router.push('/(tabs)/categories');
  };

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
        <ThemedText type="title">{t('home')}</ThemedText>
      </ThemedView>
      
      <NeonCard glow="secondary" style={styles.card}>
      <ThemedText type="subtitle">
        {isLoading ? t('loading') : t('level', { level })}
      </ThemedText>
      <ThemedText>
        {isLoading 
        ? t('calculatingProgress')
        : t('progress', { progress: Math.round(progress * 100), avgScore: averageScore.toFixed(1) })
        }
      </ThemedText>
      <NeonButton 
        title={t('startDrill')} 
        variant="primary" 
        style={styles.button}
        onPress={handleStartDrill}
        disabled={isLoading}
      />
      </NeonCard>

      <BadgeDisplay />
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
