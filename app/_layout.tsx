import { Stack } from 'expo-router';

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="welcome" options={{ headerShown: false }} />
            <Stack.Screen name="auth/welcome" options={{ headerShown: false }} />
            <Stack.Screen name="auth/login" options={{ headerShown: false }} />
            <Stack.Screen name="auth/register" options={{ headerShown: false }} />
            <Stack.Screen name="auth/verify-email" options={{ headerShown: false }} />
            <Stack.Screen name="visitor/search" options={{ headerShown: false }} />
            <Stack.Screen name="leader" options={{ headerShown: false }} />
            <Stack.Screen name="member/home" options={{ headerShown: false }} />
            <Stack.Screen name="pastor/dashboard" options={{ headerShown: false }} />
            <Stack.Screen name="disciple/home" options={{ headerShown: false }} />
            <Stack.Screen name="cell/[id]" options={{ headerShown: false }} />
            <Stack.Screen name="cell/[id]/funcoes" options={{ headerShown: false }} />
            <Stack.Screen name="plan/selection" options={{ headerShown: false }} />
        </Stack>
    );
}