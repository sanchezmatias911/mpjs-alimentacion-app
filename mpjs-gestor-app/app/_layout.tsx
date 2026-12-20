import { AlimentacionProvider } from '@/context/AlimentacionContext';
import { rootStackScreenOptions } from '@/styles';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <AlimentacionProvider>
      <StatusBar style="light" />
      <Stack screenOptions={rootStackScreenOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="alimento-form"
          options={{ title: 'Alimento', headerBackTitle: 'Volver' }}
        />
        <Stack.Screen
          name="plato-form"
          options={{ title: 'Plato', headerBackTitle: 'Volver' }}
        />
      </Stack>
    </AlimentacionProvider>
  );
}
