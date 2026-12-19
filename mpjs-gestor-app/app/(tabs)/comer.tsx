import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/home.style/home.style';
import { colors } from '@/theme/colors';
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
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>Comer plato</Text>
        <Text style={[styles.subtitle, { textTransform: 'none' }]}>
          Selecciona un plato para registrarlo en tu historial de hoy.
        </Text>
      </View>

      {error && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {platos.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            Todavía no hay platos creados. Ve a Alimentación para armar uno.
          </Text>
        </View>
      ) : (
        platos.map((plato) => {
          const kcal = calcularCaloriasPlato(plato, alimentosMap);
          const ocupado = registrandoId === plato.id;
          return (
            <View key={plato.id} style={styles.card}>
              <View style={{ flex: 1, marginRight: 12 }}>
                <Text style={styles.cardTitle}>{plato.nombre}</Text>
                <View style={styles.calorieBadge}>
                  <Text style={styles.calorieBadgeText}>🔥 {formatearKcal(kcal)} kcal</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.eatButton, ocupado && { opacity: 0.6 }]}
                disabled={registrandoId !== null}
                activeOpacity={0.8}
                onPress={() => handleComer(plato)}
              >
                <Text style={styles.eatButtonText}>
                  {ocupado ? 'Guardando...' : 'Comer'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}
