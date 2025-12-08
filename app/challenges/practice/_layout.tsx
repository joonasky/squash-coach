import { Stack } from 'expo-router';

export default function PracticeLayout() {
  return (
    <Stack>
      <Stack.Screen name="[id]" options={{ 
        headerShown: true,
        presentation: 'modal',
        title: 'Practice Challenge'
      }} />
    </Stack>
  );
}