import { colors } from '@/theme/colors';
import type { Stack, Tabs } from 'expo-router';
import type { ComponentProps } from 'react';

export const rootStackScreenOptions: ComponentProps<typeof Stack>['screenOptions'] = {
  headerStyle: { backgroundColor: colors.surfaceMuted },
  headerTintColor: colors.primary,
  headerTitleStyle: { fontWeight: '700', color: colors.textPrimary },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.background },
};

/**
 * Calcula las opciones de la barra de pestañas respetando el safe area inferior
 * (barra de navegación o gestos de Android/iOS) para que nunca quede tapada.
 */
export function getTabsScreenOptions(
  bottomInset: number
): ComponentProps<typeof Tabs>['screenOptions'] {
  const safePaddingBottom = Math.max(bottomInset, 10);
  return {
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.textMuted,
    tabBarHideOnKeyboard: true,
    tabBarStyle: {
      backgroundColor: colors.surfaceMuted,
      borderTopColor: colors.border,
      borderTopWidth: 1,
      height: 58 + safePaddingBottom,
      paddingBottom: safePaddingBottom,
      paddingTop: 8,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: '600',
    },
    headerStyle: { backgroundColor: colors.surfaceMuted },
    headerTitleStyle: { fontWeight: '700', color: colors.textPrimary, fontSize: 18 },
    headerShadowVisible: false,
    sceneStyle: { backgroundColor: colors.background },
  };
}
