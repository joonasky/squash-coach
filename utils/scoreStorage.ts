import AsyncStorage from '@react-native-async-storage/async-storage';

export type ChallengeCategory = 'Volley' | 'Drive' | 'Cross';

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

export const challengeCategories: CategoryData[] = [
  {
    id: 'Volley',
    name: 'Volley Challenges',
    description: 'Master your volley technique with these precision drills',
    challenges: [
      {
        id: 'basic-volley',
        name: 'Basic Volley',
        description: 'Foundation volley technique',
        instructions: [
          '1. Stand in the middle of the court',
          '2. Have a partner feed you balls at shoulder height',
          '3. Hit volleys alternating between forehand and backhand',
          '4. Aim for the front wall above the service line',
          '5. Count successful volleys that hit the target area',
          '6. Record your score out of 100 attempts'
        ]
      },
      {
        id: 'drop-volley',
        name: 'Drop Volley',
        description: 'Soft touch volley to front court',
        instructions: [
          '1. Position yourself mid-court',
          '2. Practice soft touch volleys',
          '3. Aim to drop the ball just above the tin',
          '4. Focus on racket control and gentle contact',
          '5. Count successful drop volleys',
          '6. Record your score out of 50 attempts'
        ]
      },
      {
        id: 'attacking-volley',
        name: 'Attacking Volley',
        description: 'Aggressive volley to win points',
        instructions: [
          '1. Take position in the front court',
          '2. Hit attacking volleys with pace',
          '3. Aim for winners to the back corners',
          '4. Focus on timing and power',
          '5. Count successful attacking shots',
          '6. Record your score out of 75 attempts'
        ]
      }
    ]
  },
  {
    id: 'Drive',
    name: 'Drive Challenges', 
    description: 'Perfect your driving technique for consistent rallying',
    challenges: [
      {
        id: 'straight-drive',
        name: 'Straight Drive',
        description: 'Classic down-the-wall drive',
        instructions: [
          '1. Start from the back corner of the court',
          '2. Drop the ball and hit a drive down the side wall',
          '3. Aim for the ball to hit the front wall and die in the back corner',
          '4. Alternate between forehand and backhand drives',
          '5. Count drives that hit the target area accurately',
          '6. Record your score out of 100 attempts'
        ]
      },
      {
        id: 'attacking-drive',
        name: 'Attacking Drive',
        description: 'Fast-paced drive for pressure',
        instructions: [
          '1. Position yourself in mid-court',
          '2. Hit drives with increased pace',
          '3. Target the back wall for tight length',
          '4. Focus on consistent power and placement',
          '5. Count successful attacking drives',
          '6. Record your score out of 80 attempts'
        ]
      },
      {
        id: 'working-drive',
        name: 'Working Drive',
        description: 'Controlled drive to maintain rallies',
        instructions: [
          '1. Start from various court positions',
          '2. Hit controlled drives with good length',
          '3. Focus on consistency over power',
          '4. Aim for second bounce near back wall',
          '5. Count successful working drives',
          '6. Record your score out of 100 attempts'
        ]
      }
    ]
  },
  {
    id: 'Cross',
    name: 'Cross Court Challenges',
    description: 'Develop your cross-court shots for tactical play',
    challenges: [
      {
        id: 'basic-cross',
        name: 'Basic Cross Court',
        description: 'Fundamental cross-court technique',
        instructions: [
          '1. Position yourself in the back corner',
          '2. Hit cross-court shots to the opposite back corner',
          '3. Ball should hit the front wall first, then side wall',
          '4. Aim for the ball to bounce in the opposite back quarter',
          '5. Practice both forehand and backhand cross courts',
          '6. Record your score out of 100 attempts'
        ]
      },
      {
        id: 'attacking-cross',
        name: 'Attacking Cross',
        description: 'Aggressive cross-court for winners',
        instructions: [
          '1. Take the ball early in mid-court',
          '2. Hit aggressive cross-courts with pace',
          '3. Aim for tight angles to the nick',
          '4. Focus on creating winner opportunities',
          '5. Count successful attacking crosses',
          '6. Record your score out of 60 attempts'
        ]
      },
      {
        id: 'defensive-cross',
        name: 'Defensive Cross',
        description: 'High, slow cross-court for time',
        instructions: [
          '1. From a defensive position',
          '2. Hit high, slow cross-courts',
          '3. Focus on buying time to recover',
          '4. Aim for good height and width',
          '5. Count successful defensive crosses',
          '6. Record your score out of 80 attempts'
        ]
      }
    ]
  }
];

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
      console.log('Score saved successfully:', newScore);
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

  getChallengeById(challengeId: string): ChallengeData | null {
    for (const category of challengeCategories) {
      const challenge = category.challenges.find(c => c.id === challengeId);
      if (challenge) return challenge;
    }
    return null;
  },

  getCategoryById(categoryId: ChallengeCategory): CategoryData | null {
    return challengeCategories.find(c => c.id === categoryId) || null;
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