import { alimentacionStyles } from '@/styles';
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
    <View style={alimentacionStyles.container}>
      <View style={alimentacionStyles.segmentContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.label}
            style={[alimentacionStyles.segmentButton, tab.active && alimentacionStyles.segmentActive]}
            onPress={() => router.replace(tab.route)}
          >
            <Text
              style={[
                alimentacionStyles.segmentText,
                tab.active && alimentacionStyles.segmentTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={alimentacionStyles.flexFill}>
        <Slot />
      </View>
    </View>
  );
}
