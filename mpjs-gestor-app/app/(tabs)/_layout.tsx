import { tabsScreenOptions } from '@/styles';
import { Tabs } from 'expo-router';
import ComerIcon from '../../assets/ComerIcon.svg';
import ComidasIcon from '../../assets/ComidasIcon.svg';
import UsuarioIcon from '../../assets/UsuarioIcon.svg';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={tabsScreenOptions}>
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
