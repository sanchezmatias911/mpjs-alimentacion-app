import { colors } from '@/theme/colors';
import { Tabs } from 'expo-router';
import ComerIcon from '../../assets/ComerIcon.svg';
import ComidasIcon from '../../assets/ComidasIcon.svg';
import UsuarioIcon from '../../assets/UsuarioIcon.svg';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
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
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => (
            <UsuarioIcon width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="comer"
        options={{
          title: 'Comer',
          tabBarIcon: ({ color, size }) => (
            <ComerIcon width={size} height={size} fill={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="alimentacion"
        options={{
          title: 'Alimentación',
          tabBarIcon: ({ color, size }) => (
            <ComidasIcon width={size} height={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
