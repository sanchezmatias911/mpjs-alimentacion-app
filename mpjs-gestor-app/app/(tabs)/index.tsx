import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/home.style/home.style';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { platos, alimentos, historial } = useAlimentacion();

 
  const [ahora, setAhora] = useState<Date | null>(null);

  useEffect(() => {
    setAhora(new Date());
    const timer = setInterval(() => setAhora(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const fechaTexto = ahora
    ? ahora.toLocaleDateString('es-AR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })
    : '';

  const horaTexto = ahora
    ? ahora.toLocaleTimeString('es-AR', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  
  const hoyISO = ahora ? ahora.toISOString().slice(0, 10) : '';
  const comidasHoy = hoyISO
    ? historial.filter((reg) => reg.fecha_hora.slice(0, 10) === hoyISO)
    : [];

  // Calcular calorías de un plato
  const calcularCaloriasPlato = (platoId: number | null) => {
    if (!platoId) return 0;
    const plato = platos.find((p) => p.id === platoId);
    if (!plato) return 0;
    return plato.alimentos.reduce((sum, item) => {
      const alimento = alimentos.find((a) => a.id === item.alimentoId);
      return sum + (alimento?.calorias ?? 0) * item.cantidad;
    }, 0);
  };

  const caloriasHoy = comidasHoy.reduce(
    (total, reg) => total + calcularCaloriasPlato(reg.plato_id),
    0
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.greeting}>¡Hola Matias!</Text>

      {ahora && (
        <Text style={styles.subtitle}>
          Hoy es {fechaTexto} • {horaTexto}
        </Text>
      )}

      {/* Resumen de calorías de hoy */}
      <View style={styles.card}>
        <View>
          <Text style={styles.cardTitle}>🔥 Hoy has comido {caloriasHoy} kcal</Text>
          <Text style={styles.sectionSubtitle}>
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
          style={styles.eatButton}
          onPress={() => router.push('/(tabs)/comer')}
        >
          <Text style={styles.eatButtonText}>Ir a Comer platos</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}