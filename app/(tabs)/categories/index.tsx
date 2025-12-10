import { StyleSheet, Image } from 'react-native';
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { NeonButton } from '@/components/ui/NeonButton';
import { NeonCard } from '@/components/ui/NeonCard';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { getLocalizedChallengeCategories } from '@/utils/localizedData';

export default function CategoriesScreen() {
  const { t } = useTranslation();
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const challengeCategories = getLocalizedChallengeCategories();
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: Colors.light.secondary, dark: Colors.dark.secondary }}
      headerImage={
        <Image
          source={require('@/assets/images/icon.png')}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">{t('challengeCategories')}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        {challengeCategories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </ThemedView>
    </ParallaxScrollView>
  );
}

export function CategoryCard({ category }: { category: ReturnType<typeof getLocalizedChallengeCategories>[0] }) {
  const { t } = useTranslation();
  return (
    <NeonCard glow="primary" style={styles.categoryCard}>
      <ThemedText type="subtitle" style={styles.categoryTitle}>
        {category.name}
      </ThemedText>
      <ThemedText style={styles.categoryDescription}>
        {category.description}
      </ThemedText>
      <ThemedText style={styles.challengeCount}>
        {t('challengesAvailable', { count: category.challenges.length })}
      </ThemedText>
      <Link
        href={{ 
          pathname: '/(tabs)/categories/[categoryId]/challenges' as any,
          params: { categoryId: category.id }
        }}
        asChild
      >
        <NeonButton 
          title={t('explore', { category: category.name })}
          variant="secondary" 
          style={styles.exploreButton}
        />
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
    gap: 12,
    marginBottom: 8,
  },
  categoryCard: {
    marginBottom: 8,
  },
  categoryTitle: {
    marginBottom: 8,
  },
  categoryDescription: {
    marginBottom: 8,
    fontSize: 14,
    lineHeight: 20,
  },
  challengeCount: {
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 12,
  },
  exploreButton: {
    alignSelf: 'flex-start',
  },
});
