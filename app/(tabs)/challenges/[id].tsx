import { PropsWithChildren, useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { ScoreStorage, Challenge } from '@/utils/scoreStorage';
import { spacing } from '@/constants/Theme';

const challengeInstructions = {
  Volley: {
    title: 'Volley Challenge',
    instructions: [
      '1. Stand in the middle of the court',
      '2. Have a partner feed you balls at shoulder height',
      '3. Hit volleys alternating between forehand and backhand',
      '4. Aim for the front wall above the service line',
      '5. Count successful volleys that hit the target area',
      '6. Record your score out of 100 attempts'
    ]
  },
  Drive: {
    title: 'Drive Challenge', 
    instructions: [
      '1. Start from the back corner of the court',
      '2. Drop the ball and hit a drive down the side wall',
      '3. Aim for the ball to hit the front wall and die in the back corner',
      '4. Alternate between forehand and backhand drives',
      '5. Count drives that hit the target area accurately',
      '6. Record your score out of 100 attempts'
    ]
  },
  Cross: {
    title: 'Cross Court Challenge',
    instructions: [
      '1. Position yourself in the back corner',
      '2. Hit cross-court shots to the opposite back corner',
      '3. Ball should hit the front wall first, then side wall',
      '4. Aim for the ball to bounce in the opposite back quarter',
      '5. Practice both forehand and backhand cross courts',
      '6. Record your score out of 100 attempts'
    ]
  }
};

function PracticeScreen({ challengeId }: { challengeId: Challenge }) {
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const [score, setScore] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const challenge = challengeInstructions[challengeId];

  const handleSubmitScore = async () => {
    const numericScore = parseInt(score);
    
    if (isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
      Alert.alert('Invalid Score', 'Please enter a score between 0 and 100');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await ScoreStorage.saveScore(challengeId, numericScore);
      Alert.alert(
        'Score Saved!', 
        `Your ${challengeId} score of ${numericScore}/100 has been recorded.`,
        [
          {
            text: 'OK',
            onPress: () => router.back()
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to save score. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!challenge) {
    return (
      <ThemedView style={practiceStyles.container}>
        <ThemedText>Challenge not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={[practiceStyles.container, { backgroundColor: Colors[mode].background }]}>
      <NeonCard glow="primary" style={practiceStyles.card}>
        <ThemedText type="title" style={practiceStyles.title}>
          {challenge.title}
        </ThemedText>
        
        <ThemedView style={practiceStyles.instructionsContainer}>
          <ThemedText type="subtitle" style={practiceStyles.sectionTitle}>
            Instructions:
          </ThemedText>
          {challenge.instructions.map((instruction, index) => (
            <ThemedText key={index} style={practiceStyles.instruction}>
              {instruction}
            </ThemedText>
          ))}
        </ThemedView>

        <NeonCard glow="secondary" style={practiceStyles.scoreCard}>
          <ThemedText type="subtitle" style={practiceStyles.sectionTitle}>
            Enter Your Score
          </ThemedText>
          <ThemedText style={practiceStyles.scoreHint}>
            Enter a number between 0-100 based on successful attempts
          </ThemedText>
          
          <TextInput
            style={[practiceStyles.input, { 
              borderColor: Colors[mode].border,
              backgroundColor: Colors[mode].surface,
              color: Colors[mode].text
            }]}
            value={score}
            onChangeText={setScore}
            placeholder="Score (0-100)"
            placeholderTextColor={Colors[mode].mutedText}
            keyboardType="numeric"
            maxLength={3}
          />
          
          <NeonButton
            title={isSubmitting ? "Saving..." : "Save Score"}
            variant="accent"
            onPress={handleSubmitScore}
            disabled={isSubmitting || !score}
            style={practiceStyles.submitButton}
          />
        </NeonCard>
      </NeonCard>
    </ScrollView>
  );
}

export default function ChallengeView({ children, title }: PropsWithChildren & { title: string }) {
  const theme = useColorScheme() ?? 'light';
  const { id, mode } = useLocalSearchParams();
  const [currentScore, setCurrentScore] = useState<number | null>(null);
  const challengeId = Array.isArray(id) ? id[0] : id;
  const viewMode = Array.isArray(mode) ? mode[0] : mode;
  
  useEffect(() => {
    loadCurrentScore();
  }, [challengeId]);

  const loadCurrentScore = async () => {
    if (challengeId) {
      const score = await ScoreStorage.getScore(challengeId as Challenge);
      setCurrentScore(score);
    }
  };

  const handlePracticePress = () => {
    router.push({
      pathname: '/(tabs)/challenges/[id]' as any,
      params: { id: challengeId, mode: 'practice' }
    });
  };

  // If in practice mode, show the practice screen
  if (viewMode === 'practice') {
    return <PracticeScreen challengeId={challengeId as Challenge} />;
  }

  return (
    <NeonCard glow="secondary">
      <TouchableOpacity style={styles.heading} activeOpacity={0.8}>
        <IconSymbol
          name="star.fill"
          size={18}
          weight="medium"
          color={theme === 'light' ? Colors.light.icon : Colors.dark.icon}
        />
        <ThemedText type="defaultSemiBold">{id}</ThemedText>
      </TouchableOpacity>
      <ThemedView style={styles.content}>
        <ThemedText>
          {currentScore !== null 
            ? `Current best score: ${currentScore} / 100`
            : 'No score recorded yet'
          }
        </ThemedText>
        <NeonButton 
          title="Practice Now" 
          variant="primary" 
          style={styles.action}
          onPress={handlePracticePress}
        />
      </ThemedView>
    </NeonCard>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  content: {
    marginTop: 6,
    marginLeft: 24,
  },
  action: {
    marginTop: 12,
    alignSelf: 'flex-start',
  },
});

const practiceStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  card: {
    marginBottom: spacing.lg,
  },
  title: {
    textAlign: 'center',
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
