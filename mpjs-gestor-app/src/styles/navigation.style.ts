import { colors } from '@/theme/colors';
import type { Stack, Tabs } from 'expo-router';
import type { ComponentProps } from 'react';

export const rootStackScreenOptions: ComponentProps<typeof Stack>['screenOptions'] = {
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.primary,
  headerTitleStyle: { fontWeight: '700', color: colors.textPrimary },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.background },
};

export const tabsScreenOptions: ComponentProps<typeof Tabs>['screenOptions'] = {
  tabBarActiveTintColor: colors.primary,
  tabBarInactiveTintColor: colors.textMuted,
  tabBarStyle: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: 62,
    paddingBottom: 8,
    paddingTop: 6,
  },
  tabBarLabelStyle: {
    fontSize: 12,
    fontWeight: '600',
  },
  headerStyle: { backgroundColor: colors.surface },
  headerTitleStyle: { fontWeight: '700', color: colors.textPrimary, fontSize: 18 },
  headerShadowVisible: false,
};
