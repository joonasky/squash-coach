import { PropsWithChildren } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';

export default function Challenge({ children, title }: PropsWithChildren & { title: string }) {
  const theme = useColorScheme() ?? 'light';
  const { id } = useLocalSearchParams();
  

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
        <ThemedText>You have reached 37 / 100</ThemedText>
        <NeonButton title="Practice Now" variant="primary" style={styles.action} />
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
