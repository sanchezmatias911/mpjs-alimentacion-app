import { useAlimentacion } from '@/context/AlimentacionContext';
import { PlatoDB } from '@/types/databaseTypes/alimentacion.types';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

export function useComerPlato() {
  const router = useRouter();
  const { platos, alimentosMap, registrarComida, cargando, error } = useAlimentacion();
  const [registrandoId, setRegistrandoId] = useState<number | null>(null);

  const comerPlato = async (plato: PlatoDB) => {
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

  return {
    platos,
    alimentosMap,
    registrandoId,
    cargando,
    error,
    comerPlato,
  };
}
