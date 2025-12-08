import { Stack } from 'expo-router';

export default function ChallengesCategoryLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="[id]"
        options={{
          headerShown: true,
          presentation: 'card',
          title: 'Category Challenges',
          headerBackTitle: 'Categories',
        }}
      />
    </Stack>
  );
}