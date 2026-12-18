import { Tabs } from 'expo-router';
import  ComidasIcon  from '../../assets/ComidasIcon.svg'
import  TareasIcon  from '../../assets/TareasIcon.svg'
import  UsuarioIcon  from '../../assets/UsuarioIcon.svg'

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
        name="tareas"
        options={{
          title: 'Tareas',
          tabBarIcon: ({ color, size }) => (
            <TareasIcon width={size} height={size} />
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