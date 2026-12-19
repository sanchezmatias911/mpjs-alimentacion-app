import { AlimentacionProvider } from '@/context/AlimentacionContext';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <AlimentacionProvider>
      <Stack>       
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="alimento-form" options={{ title: 'Alimento', headerBackTitle: 'Volver' }} />
        <Stack.Screen name="plato-form" options={{ title: 'Plato', headerBackTitle: 'Volver' }} />
      </Stack>     
    </AlimentacionProvider>
  );
}