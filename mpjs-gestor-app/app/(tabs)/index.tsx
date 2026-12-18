import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/home.style/home.style';
import { PlatoDB } from '@/types/databaseTypes/alimentacion.types';
import { useRouter } from 'expo-router';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { platos, registrarComida } = useAlimentacion();

  const handleComer = (plato: PlatoDB) => {
    registrarComida(plato);
    Alert.alert('¡Registrado!', `Se agregó "${plato.nombre}" al historial.`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.greeting}>¡Hola Matias!</Text>
      <Text style={styles.subtitle}>Hoy es Lunes, quiero que tengas un hermoso día.</Text>

      <TouchableOpacity
        style={styles.button}
        // onPress={() => router.push('/(tabs)/nueva')}
      >
        <Text style={styles.buttonText}>+ Agregar nueva tarea</Text>
      </TouchableOpacity>

      {/* Sección Comer Plato */}
      <View style={styles.comerSection}>
        <Text style={styles.sectionTitle}>🍽️ Comer plato</Text>
        <Text style={styles.sectionSubtitle}>
          Selecciona uno de tus platos para registrar la fecha y hora en el historial.
        </Text>

        {platos.length === 0 ? (
          <Text style={styles.emptyText}>
            Todavía no hay platos creados. Ve a Alimentación para armar uno.
          </Text>
        ) : (
          platos.map((plato) => (
            <View key={plato.id} style={styles.card}>
              <Text style={styles.cardTitle}>{plato.nombre}</Text>
              <TouchableOpacity
                style={styles.eatButton}
                onPress={() => handleComer(plato)}
              >
                <Text style={styles.eatButtonText}>Comer ahora</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}