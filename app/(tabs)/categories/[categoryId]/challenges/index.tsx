import { StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useEffect, useState } from 'react';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { NeonButton } from '@/components/ui/NeonButton';
import { NeonCard } from '@/components/ui/NeonCard';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { 
  ScoreStorage, 
  ChallengeCategory, 
  CategoryData, 
  ChallengeData,
  ChallengeScore 
} from '@/utils/scoreStorage';
import { spacing } from '@/constants/Theme';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams();
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const categoryId = Array.isArray(id) ? id[0] : id;
  
  const [category, setCategory] = useState<CategoryData | null>(null);
  const [scores, setScores] = useState<ChallengeScore[]>([]);
  
  useEffect(() => {
    loadCategoryData();
  }, [categoryId]);

  const loadCategoryData = async () => {
    if (categoryId) {
      const categoryData = ScoreStorage.getCategoryById(categoryId as ChallengeCategory);
      const categoryScores = await ScoreStorage.getCategoryScores(categoryId as ChallengeCategory);
      console.log('Loaded category data:', categoryId, categoryData, categoryScores);
      setCategory(categoryData);
      setScores(categoryScores);
    }
  };

  const handleChallengePress = (challenge: ChallengeData) => {
    router.push({
      pathname: '/categories/[categoryId]/challenges/[id]' as any,
      params: { 
        categoryId: categoryId,
        id: challenge.id,
      }
    });
  };

  const getScoreForChallenge = (challengeId: string): number | null => {
    const score = scores.find(s => s.challengeId === challengeId);
    return score ? score.score : null;
  };

  if (!category) {
    return (
      <ThemedView style={[styles.container, { backgroundColor: Colors[mode].background }]}>
        <ThemedText>Category not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: Colors[mode].background }]}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          {category.name}
        </ThemedText>
        <ThemedText style={styles.description}>
          {category.description}
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.challengesList}>
        {category.challenges.map((challenge) => {
          const score = getScoreForChallenge(challenge.id);
          
          return (
            <NeonCard key={challenge.id} glow="secondary" style={styles.challengeCard}>
              <ThemedText type="subtitle" style={styles.challengeName}>
                {challenge.name}
              </ThemedText>
              <ThemedText style={styles.challengeDescription}>
                {challenge.description}
              </ThemedText>
              
              {score !== null && (
                <ThemedText style={styles.scoreText}>
                  Best Score: {score}/100
                </ThemedText>
              )}
              
              <NeonButton
                title={score !== null ? "Practice Again" : "Start Challenge"}
                variant="primary"
                onPress={() => handleChallengePress(challenge)}
                style={styles.practiceButton}
              />
            </NeonCard>
          );
        })}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  description: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 22,
  },
  challengesList: {
    gap: spacing.md,
  },
  challengeCard: {
    marginBottom: spacing.sm,
  },
  challengeName: {
    marginBottom: spacing.sm,
  },
  challengeDescription: {
    fontSize: 14,
    marginBottom: spacing.md,
  },
  scoreText: {
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: spacing.md,
  },
  practiceButton: {
    alignSelf: 'flex-start',
  },
});