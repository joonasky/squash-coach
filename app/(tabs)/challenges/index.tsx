import { StyleSheet, Image, TouchableHighlight } from 'react-native';
import { PropsWithChildren } from 'react';
import { Link } from 'expo-router';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function ChallengesScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <Image
          source={require('@/assets/images/squash-equipment.jpg')}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Challenges</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ChallengeLink title={"Volley"}/>
        <ChallengeLink title={"Drive"}/>
        <ChallengeLink title={"Cross"}/>
      </ThemedView>
    </ParallaxScrollView>
  );
}

export function ChallengeLink({ children, title }: PropsWithChildren & { title: string }) {

  return (
    <ThemedView>
      <Link href={{
          pathname: '/(tabs)/challenges/[id]',
          params: { id: title }
        }} asChild>
      <TouchableHighlight>
        <ThemedView style={styles.button}>
        <ThemedText style={styles.buttonText}>{title}</ThemedText>
        </ThemedView>
      </TouchableHighlight>
    </Link>
    </ThemedView>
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
    gap: 8,
    marginBottom: 8,
  },
  button: {
    marginBottom: 30,
    width: 260,
    alignItems: 'center',
    backgroundColor: '#2196F3',
  },
  buttonText: {
    textAlign: 'center',
    padding: 20,
    color: 'white',
  },
});
