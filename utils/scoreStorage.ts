import AsyncStorage from '@react-native-async-storage/async-storage';

export type ChallengeCategory = 'Volley' | 'Drive' | 'Cross' | 'Drop' | 'Boast' | 'Serve';

export interface ChallengeData {
  id: string;
  name: string;
  description: string;
  instructions: string[];
}

export interface CategoryData {
  id: ChallengeCategory;
  name: string;
  description: string;
  challenges: ChallengeData[];
}

export interface ChallengeScore {
  challengeId: string;
  categoryId: ChallengeCategory;
  score: number;
  date: string;
}

const SCORES_KEY = 'challenge_scores';

export const ScoreStorage = {
  async saveScore(challengeId: string, categoryId: ChallengeCategory, score: number): Promise<void> {
    try {
      const existingScores = await ScoreStorage.getScores();
      const newScore: ChallengeScore = {
        challengeId,
        categoryId,
        score,
        date: new Date().toISOString(),
      };
      
      // Remove existing score for this challenge (keep only latest)
      const filteredScores = existingScores.filter(s => s.challengeId !== challengeId);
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

  async getScore(challengeId: string): Promise<number | null> {
    const scores = await ScoreStorage.getScores();
    const challengeScore = scores.find(s => s.challengeId === challengeId);
    return challengeScore ? challengeScore.score : null;
  },

  async getCategoryScores(categoryId: ChallengeCategory): Promise<ChallengeScore[]> {
    const scores = await ScoreStorage.getScores();
    return scores.filter(s => s.categoryId === categoryId);
  },

  async getAverageScore(): Promise<number> {
    const scores = await ScoreStorage.getScores();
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