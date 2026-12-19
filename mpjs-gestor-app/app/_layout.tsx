import { AlimentacionProvider } from '@/context/AlimentacionContext';
import { colors } from '@/theme/colors';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <AlimentacionProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontWeight: '700', color: colors.textPrimary },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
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
