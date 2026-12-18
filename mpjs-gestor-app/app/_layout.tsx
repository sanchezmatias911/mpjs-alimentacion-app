import { AlimentacionProvider } from '@/context/AlimentacionContext';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <AlimentacionProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </AlimentacionProvider>
  );
}