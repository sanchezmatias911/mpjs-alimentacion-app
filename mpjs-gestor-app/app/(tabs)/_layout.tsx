import { Tabs } from 'expo-router';
import ComerIcon from '../../assets/ComerIcon.svg';
import ComidasIcon from '../../assets/ComidasIcon.svg';
import UsuarioIcon from '../../assets/UsuarioIcon.svg';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#64748b',
        headerStyle: { backgroundColor: '#ffffff' },
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => (
            <UsuarioIcon width={size} height={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="comer"
        options={{
        title: 'Comer',
        tabBarIcon: ({ color, size }) => (
            <ComerIcon width={size} height={size} />
        ),
  }}
/>
    
      <Tabs.Screen
        name="alimentacion"
        options={{
          title: 'Alimentacion',
          tabBarIcon: ({ color, size }) => (
           <ComidasIcon width={size} height={size} />
          ),
        }}
      />
      
    </Tabs>
  );
}