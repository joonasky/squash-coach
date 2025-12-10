import { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { ScoreStorage, ChallengeCategory } from '@/utils/scoreStorage';
import { getLocalizedChallengeCategories } from '@/utils/localizedData';
import { spacing } from '@/constants/Theme';

type Badge = {
  id: ChallengeCategory;
  name: string;
  icon: string;
  earned: boolean;
};

export function BadgeDisplay() {
  const { t } = useTranslation();
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const [badges, setBadges] = useState<Badge[]>([]);
  
  const loadBadges = useCallback(async () => {
    const categories = getLocalizedChallengeCategories();
    const badgeData: Badge[] = [];
    
    for (const category of categories) {
      const scores = await ScoreStorage.getCategoryScores(category.id as ChallengeCategory);
      const completedChallenges = scores.filter(score => score.score > 0).length;
      const totalChallenges = category.challenges.length;
      const isEarned = completedChallenges === totalChallenges;
      
      let icon = '';
      let color = '';
      
      switch (category.id) {
        case 'Volley':
          icon = '🚀';
          break;
        case 'Drive':
          icon = '🏎';
          break;
        case 'Cross':
          icon = '🌉';
          break;
        case 'Drop':
          icon = '💧';
          break;
        case 'Boast':
          icon = '💎';
          break;
        default:
          icon = '🏆';
      }
      
      badgeData.push({
        id: category.id as ChallengeCategory,
        name: category.id,
        icon,
        earned: isEarned
      });
    }
    
    setBadges(badgeData);
  }, []);
  
  useFocusEffect(
    useCallback(() => {
      loadBadges();
    }, [loadBadges])
  );
  
  const earnedBadges = badges.filter(badge => badge.earned);
  
  if (earnedBadges.length === 0) {
    return null;
  }
  
  return (
    <ThemedView style={viewStyles.container}>
      <ThemedText type="subtitle" style={viewStyles.title}>
        {t('badges', { defaultValue: 'Badges Earned' })}
      </ThemedText>
      <View style={viewStyles.badgeGrid}>
        {earnedBadges.map((badge, index) => (
          <AnimatedBadge
            key={badge.id}
            badge={badge}
            delay={index * 200}
            mode={mode}
          />
        ))}
      </View>
    </ThemedView>
  );
}

type AnimatedBadgeProps = {
  badge: Badge;
  delay: number;
  mode: 'light' | 'dark';
};

function AnimatedBadge({ badge, delay, mode }: AnimatedBadgeProps) {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const glow = useSharedValue(0);
  
  useEffect(() => {
    scale.value = withDelay(
      delay,
      withSequence(
        withTiming(1.2, { duration: 300 }),
        withTiming(1, { duration: 200 })
      )
    );
    
    opacity.value = withDelay(delay, withTiming(1, { duration: 400 }));
    
    // Subtle glow animation
    glow.value = withDelay(
      delay + 500,
      withSequence(
        withTiming(1, { duration: 800 }),
        withTiming(0.7, { duration: 800 })
      )
    );
  }, [delay]);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));
  
  const glowStyle = useAnimatedStyle(() => ({
    shadowOpacity: glow.value * 0.6,
  }));
  
  return (
    <Animated.View
      style={[
        animatedStyle,
        glowStyle,
      ]}
    >
      <GoldMedal emoji={badge.icon} text={badge.name} />
    </Animated.View>
  );
}

const GoldMedal = ({ emoji, text }: { emoji: string; text: string }) => {
  return (
    <View style={badgeStyle.container}>
      {/* 🏅 Ribbon (Red/White/Blue) */}
      <View style={badgeStyle.ribbonContainer}>
        <View style={badgeStyle.ribbonStripeRed} />
        <View style={badgeStyle.ribbonStripeWhite} />
        <View style={badgeStyle.ribbonStripeBlue} />
      </View>

      {/* 🥇 Medal Circle Container */}
      <View style={badgeStyle.medalCircleContainer}>
        {/* Outer Ring: Simulates the shiny Gold (shadow provides the depth) */}
        <View style={badgeStyle.outerRing}>
          {/* Inner Circle: For the content */}
          <View style={badgeStyle.innerCircle}>
            <Text style={badgeStyle.emojiText}>{emoji}</Text>
            <Text style={badgeStyle.winnerText}>{text}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const viewStyles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
  },
});

const badgeStyle = StyleSheet.create({
  container: {
    // Positioning the medal below the ribbon
    alignItems: 'center',
    marginTop: 20, // Add space above the ribbon
    // 
  },

  // --- RIBBON STYLES ---
  ribbonContainer: {
    flexDirection: 'row',
    height: 30, // Height of the ribbon
    width: 100, // Width of the ribbon
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    overflow: 'hidden', // Ensures stripes are contained
    marginBottom: -10, // Overlap the medal slightly
    zIndex: 1, // Ensure the ribbon is on top of the medal
  },
  ribbonStripeRed: {
    flex: 1,
    backgroundColor: '#C70039', // Red
  },
  ribbonStripeWhite: {
    flex: 0.5,
    backgroundColor: '#FFFFFF', // White
  },
  ribbonStripeBlue: {
    flex: 1,
    backgroundColor: '#1E47A3', // Blue
  },

  // --- MEDAL STYLES ---
  medalCircleContainer: {
    // Used to align the medal under the ribbon
    alignItems: 'center',
    // We add a subtle shadow to the whole medal
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },

  // The main gold ring
  outerRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFD700', // Gold color
    justifyContent: 'center',
    alignItems: 'center',

    // Inner shadow to simulate the beveled edge (shiny effect)
    shadowColor: '#FFC400', // Lighter gold/yellow for shine
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    
    // Outer highlight/depth for a more 3D look
    borderWidth: 5,
    borderColor: '#E6B800', // Darker gold for edge definition
  },

  // The inner content area (often a different color like white)
  innerCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFFFFF', // White background for contrast
    justifyContent: 'center',
    alignItems: 'center',

    // Border to separate it from the gold
    borderWidth: 2,
    borderColor: '#E6B800',
  },

  // --- TEXT STYLES ---
  emojiText: {
    fontSize: 40,
    marginBottom: 5,
  },
  winnerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
    textTransform: 'uppercase',
  },
});