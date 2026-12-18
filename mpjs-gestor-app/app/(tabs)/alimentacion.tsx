import {
  AlimentosSection,
  HistorialSection,
  PlatosSection,
} from '@/components/';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

type Seccion = 'alimentos' | 'platos' | 'historial';

export default function AlimentacionScreen() {
  const [seccion, setSeccion] = useState<Seccion>('alimentos');

  return (
    <View style={styles.container}>
      <View style={styles.segmentContainer}>
        {(['alimentos', 'platos', 'historial'] as Seccion[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.segmentButton, seccion === tab && styles.segmentActive]}
            onPress={() => setSeccion(tab)}
          >
            <Text style={[styles.segmentText, seccion === tab && styles.segmentTextActive]}>
              {tab === 'alimentos' ? 'Alimentos' : tab === 'platos' ? 'Platos' : 'Historial'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {seccion === 'alimentos' && <AlimentosSection />}
        {seccion === 'platos' && <PlatosSection />}
        {seccion === 'historial' && <HistorialSection />}
      </ScrollView>
    </View>
  );
}