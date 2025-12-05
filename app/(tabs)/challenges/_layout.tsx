import { Stack } from "expo-router"

export default function ChallengesLayout() {
    return (
        <Stack>
            <Stack.Screen 
                name="index" 
                options={{
                    title: 'Challenges',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            />
            <Stack.Screen 
                name="[id]" 
                options={{
                    title: 'Challenge',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            />
        </Stack>
    )
}