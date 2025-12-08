import { useEffect } from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

// Legacy route - redirects to new category structure
export default function LegacyChallengeRedirect() {
  const { id } = useLocalSearchParams();
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const challengeId = Array.isArray(id) ? id[0] : id;

  useEffect(() => {
    if (challengeId && (challengeId === 'Volley' || challengeId === 'Drive' || challengeId === 'Cross')) {
      // Redirect to new category structure
      router.replace({
        pathname: '../../challenges/category/[id]' as any,
        params: { id: challengeId }
      });
    }
  }, [challengeId]);

  return (
    <ThemedView style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center',
      backgroundColor: Colors[mode].background 
    }}>
      <ThemedText>Redirecting to {challengeId} challenges...</ThemedText>
    </ThemedView>
  );
}
