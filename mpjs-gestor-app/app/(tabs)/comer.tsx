import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/home.style/home.style';
import { PlatoDB } from '@/types/databaseTypes/alimentacion.types';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function ComerScreen() {
  const { platos, alimentos, registrarComida } = useAlimentacion();

  const calcularCalorias = (plato: PlatoDB) =>
    plato.alimentos.reduce((sum, item) => {
      const alimento = alimentos.find((a) => a.id === item.alimentoId);
      return sum + (alimento?.calorias ?? 0) * item.cantidad;
    }, 0);

  const handleComer = (plato: PlatoDB) => {
    registrarComida(plato);
    Alert.alert('¡Registrado!', `Se agregó "${plato.nombre}" al historial de hoy.`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.sectionTitle}>🍽️ Comer plato</Text>
      <Text style={styles.sectionSubtitle}>
        Selecciona un plato para registrar fecha y hora en tu historial.
      </Text>

      {platos.length === 0 ? (
        <Text style={styles.emptyText}>
          Todavía no hay platos creados. Ve a Alimentación para armar uno.
        </Text>
      ) : (
        platos.map((plato) => (
          <View key={plato.id} style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{plato.nombre}</Text>
              <Text style={styles.sectionSubtitle}>
                🔥 {calcularCalorias(plato)} kcal
              </Text>
            </View>
            <TouchableOpacity
              style={styles.eatButton}
              onPress={() => handleComer(plato)}
            >
              <Text style={styles.eatButtonText}>Comer ahora</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}