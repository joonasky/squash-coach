import AsyncStorage from '@react-native-async-storage/async-storage';

export type Challenge = 'Volley' | 'Drive' | 'Cross';

export interface ChallengeScore {
  challenge: Challenge;
  score: number;
  date: string;
}

const SCORES_KEY = 'challenge_scores';

export const ScoreStorage = {
  async saveScore(challenge: Challenge, score: number): Promise<void> {
    try {
      const existingScores = await this.getScores();
      const newScore: ChallengeScore = {
        challenge,
        score,
        date: new Date().toISOString(),
      };
      
      // Remove existing score for this challenge (keep only latest)
      const filteredScores = existingScores.filter(s => s.challenge !== challenge);
      const updatedScores = [...filteredScores, newScore];
      
      await AsyncStorage.setItem(SCORES_KEY, JSON.stringify(updatedScores));
    } catch (error) {
      console.error('Failed to save score:', error);
    }
  },

  async getScores(): Promise<ChallengeScore[]> {
    try {
      const scoresJson = await AsyncStorage.getItem(SCORES_KEY);
      return scoresJson ? JSON.parse(scoresJson) : [];
    } catch (error) {
      console.error('Failed to get scores:', error);
      return [];
    }
  },

  async getScore(challenge: Challenge): Promise<number | null> {
    const scores = await this.getScores();
    const challengeScore = scores.find(s => s.challenge === challenge);
    return challengeScore ? challengeScore.score : null;
  },

  async getAverageScore(): Promise<number> {
    const scores = await this.getScores();
    if (scores.length === 0) return 0;
    
    const total = scores.reduce((sum, score) => sum + score.score, 0);
    return total / scores.length;
  },

  getLevel(averageScore: number): { level: number; progress: number } {
    // Level calculation: every 20 points = 1 level
    const level = Math.floor(averageScore / 20) + 1;
    const progress = (averageScore % 20) / 20;
    
    return { level, progress };
  }
};