import React, { useState, useEffect } from 'react';
import { StyleSheet, TextInput, Alert, ScrollView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { spacing } from '@/constants/Theme';
import { 
  ScoreStorage, 
  ChallengeCategory, 
  ChallengeData 
} from '@/utils/scoreStorage';
import { getLocalizedChallengeById } from '@/utils/localizedData';

export default function PracticeScreen() {
  const { i18n, t } = useTranslation();
  const { challengeId, categoryId } = useLocalSearchParams();
  const challengeIdValue = Array.isArray(challengeId) ? challengeId[0] : challengeId;
  const categoryValue = Array.isArray(categoryId) ? categoryId[0] : categoryId;
  
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const [score, setScore] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [challenge, setChallenge] = useState<ChallengeData | null>(null);

  useEffect(() => {
    if (challengeIdValue) {
      const challengeData = getLocalizedChallengeById(challengeIdValue);
      setChallenge(challengeData);
    }
  }, [challengeIdValue]);

  const handleSubmitScore = async () => {
    const numericScore = parseInt(score);
    
    if (isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
      Alert.alert(t('invalidScore'), t('scoreRangeError'));
      return;
    }

    if (!challengeIdValue || !categoryValue) {
      Alert.alert(t('error'), t('missingChallengeInfo'));
      return;
    }

    setIsSubmitting(true);
    
    try {
      await ScoreStorage.saveScore(
        challengeIdValue, 
        categoryValue as ChallengeCategory, 
        numericScore
      );
      Alert.alert(
        t('scoreSaved'), 
        t('scoreRecorded', { name: challenge?.name, score: numericScore }),
        [
          {
            text: t('ok'),
            onPress: () => router.back()
          }
        ]
      );
    } catch (error) {
      console.error('Error saving score:', error);
      Alert.alert(t('error'), t('saveScoreError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!challenge) {
    return (
      <ThemedView style={[styles.container, { backgroundColor: Colors[mode].background }]}>
        <ThemedText>{t('challengeNotFound')}</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: Colors[mode].background }]}>
      <NeonCard glow="primary" style={styles.card}>
        <ThemedText type="title" style={styles.title}>
          {challenge.name}
        </ThemedText>
        
        <ThemedText style={styles.description}>
          {challenge.description}
        </ThemedText>
        
        <ThemedView style={styles.instructionsContainer}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            {t('instructions')}
          </ThemedText>
          {challenge.instructions.map((instruction, index) => (
            <ThemedText key={index} style={styles.instruction}>
              {instruction}
            </ThemedText>
          ))}
        </ThemedView>

        <NeonCard glow="secondary" style={styles.scoreCard}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            {t('enterScore')}
          </ThemedText>
          <ThemedText style={styles.scoreHint}>
            {t('scoreHint')}
          </ThemedText>
          
          <TextInput
            style={[styles.input, { 
              borderColor: Colors[mode].border,
              backgroundColor: Colors[mode].surface,
              color: Colors[mode].text
            }]}
            value={score}
            onChangeText={setScore}
            placeholder={t('scorePlaceholder')}
            placeholderTextColor={Colors[mode].mutedText}
            keyboardType="numeric"
            maxLength={3}
          />
          
          <NeonButton
            title={isSubmitting ? t('saving') : t('saveScore')}
            variant="accent"
            onPress={handleSubmitScore}
            disabled={isSubmitting || !score}
            style={styles.submitButton}
          />
        </NeonCard>
      </NeonCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  card: {
    marginBottom: spacing.lg,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  description: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: spacing.xl,
  },
  instructionsContainer: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },
  instruction: {
    marginBottom: spacing.sm,
    marginLeft: spacing.sm,
  },
  scoreCard: {
    marginTop: spacing.md,
  },
  scoreHint: {
    fontSize: 14,
    marginBottom: spacing.md,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: spacing.md,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  submitButton: {
    alignSelf: 'center',
  },
});