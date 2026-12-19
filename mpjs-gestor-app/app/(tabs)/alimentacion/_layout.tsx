import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { Href, Slot, usePathname, useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

export default function AlimentacionLayout() {
  const router = useRouter();
  const pathname = usePathname();

  const tabs: { label: string; route: Href; active: boolean }[] = [
    {
      label: 'Alimentos',
      route: '/(tabs)/alimentacion',
      active: pathname === '/alimentacion' || pathname === '/alimentacion/',
    },
    {
      label: 'Platos',
      route: '/(tabs)/alimentacion/platos',
      active: pathname.includes('platos'),
    },
    {
      label: 'Historial',
      route: '/(tabs)/alimentacion/historial',
      active: pathname.includes('historial'),
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.segmentContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.label}
            style={[styles.segmentButton, tab.active && styles.segmentActive]}
            onPress={() => router.replace(tab.route)}
          >
            <Text style={[styles.segmentText, tab.active && styles.segmentTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ flex: 1 }}>
        <Slot />
      </View>
    </View>
  );
}