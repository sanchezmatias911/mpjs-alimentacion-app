import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/home.style/home.style';
import {
  formatFechaLarga,
  formatHora,
  getLocalDateKeyFromISO,
  toLocalDateKey,
} from '@/utils/fecha';
import { calcularCaloriasRegistro, formatearKcal } from '@/utils/nutricion';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { platosMap, alimentosMap, historial, cargando, error } = useAlimentacion();

  const [ahora, setAhora] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setAhora(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const fechaTexto = formatFechaLarga(ahora);
  const horaTexto = formatHora(ahora);
  const hoyKey = toLocalDateKey(ahora);

  const { comidasHoy, caloriasHoy } = useMemo(() => {
    const hoy = historial.filter(
      (reg) => (reg.fecha_local || getLocalDateKeyFromISO(reg.fecha_hora)) === hoyKey
    );
    const total = hoy.reduce(
      (sum, reg) => sum + calcularCaloriasRegistro(reg, platosMap, alimentosMap),
      0
    );
    return { comidasHoy: hoy, caloriasHoy: total };
  }, [historial, hoyKey, platosMap, alimentosMap]);

  if (cargando) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.greeting}>¡Hola Matias!</Text>

      <Text style={styles.subtitle}>
        Hoy es {fechaTexto} • {horaTexto}
      </Text>

      {error && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>
            🔥 Hoy has comido {formatearKcal(caloriasHoy)} kcal
          </Text>
          <Text style={[styles.sectionSubtitle, { marginBottom: 0 }]}>
            Platos registrados hoy: {comidasHoy.length}
          </Text>
        </View>
      </View>

      <View style={styles.comerSection}>
        <Text style={styles.sectionTitle}>🍽️ Comer plato</Text>
        <Text style={styles.sectionSubtitle}>
          Abre la pestaña de platos para registrar lo que comiste.
        </Text>
        <TouchableOpacity
          style={[styles.eatButton, { alignItems: 'center', paddingVertical: 12 }]}
          onPress={() => router.push('/(tabs)/comer')}
        >
          <Text style={styles.eatButtonText}>Ir a Comer platos</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
