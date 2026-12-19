import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/home.style/home.style';
import { PlatoDB } from '@/types/databaseTypes/alimentacion.types';
import { calcularCaloriasPlato, formatearKcal } from '@/utils/nutricion';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ComerScreen() {
  const router = useRouter();
  const { platos, alimentosMap, registrarComida, cargando, error } = useAlimentacion();
  const [registrandoId, setRegistrandoId] = useState<number | null>(null);

  const handleComer = async (plato: PlatoDB) => {
    if (registrandoId !== null) return;
    try {
      setRegistrandoId(plato.id);
      await registrarComida(plato);
      Alert.alert(
        '¡Buen provecho! 🍽️',
        `Se registró "${plato.nombre}" en tu historial de hoy.`,
        [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
      );
    } catch {
      Alert.alert('Error', 'No se pudo registrar la comida. Intenta nuevamente.');
    } finally {
      setRegistrandoId(null);
    }
  };

  if (cargando) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.sectionTitle}>🍽️ Comer plato</Text>
      <Text style={styles.sectionSubtitle}>
        Selecciona un plato para registrar fecha y hora en tu historial.
      </Text>

      {error && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {platos.length === 0 ? (
        <Text style={styles.emptyText}>
          Todavía no hay platos creados. Ve a Alimentación para armar uno.
        </Text>
      ) : (
        platos.map((plato) => {
          const kcal = calcularCaloriasPlato(plato, alimentosMap);
          const ocupado = registrandoId === plato.id;
          return (
            <View key={plato.id} style={styles.card}>
              <View style={{ flex: 1, marginRight: 12 }}>
                <Text style={styles.cardTitle}>{plato.nombre}</Text>
                <Text style={[styles.sectionSubtitle, { marginBottom: 0 }]}>
                  🔥 {formatearKcal(kcal)} kcal
                </Text>
              </View>
              <TouchableOpacity
                style={[styles.eatButton, ocupado && { opacity: 0.6 }]}
                disabled={registrandoId !== null}
                onPress={() => handleComer(plato)}
              >
                <Text style={styles.eatButtonText}>
                  {ocupado ? 'Guardando...' : 'Comer ahora'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}
