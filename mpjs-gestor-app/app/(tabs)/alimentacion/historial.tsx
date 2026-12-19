import { useAlimentacion } from '@/context/AlimentacionContext';
import { AlimentacionService } from '@/database/alimentacionService';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { RegistroComidaDB } from '@/types/databaseTypes/alimentacion.types';
import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function HistorialScreen() {
  const { platos, alimentos, historial } = useAlimentacion();
  const hoyISO = new Date().toISOString().slice(0, 10);

  const [fechaSeleccionada, setFechaSeleccionada] = useState(hoyISO);
  const [registrosDia, setRegistrosDia] = useState<RegistroComidaDB[]>([]);
  const [fechasMarcadas, setFechasMarcadas] = useState<Record<string, any>>({});

  useEffect(() => {
    const cargarFechas = async () => {
      const fechas = await AlimentacionService.getFechasConRegistros();
      const marks: Record<string, any> = {};
      for (const f of fechas) {
        marks[f] = { marked: true, dotColor: '#2563eb' };
      }
      marks[fechaSeleccionada] = {
        ...marks[fechaSeleccionada],
        selected: true,
        selectedColor: '#2563eb',
      };
      setFechasMarcadas(marks);
    };
    cargarFechas();
  }, [fechaSeleccionada, historial]);

  useEffect(() => {
    const cargarDia = async () => {
      const data = await AlimentacionService.getHistorialPorFecha(fechaSeleccionada);
      setRegistrosDia(data);
    };
    cargarDia();
  }, [fechaSeleccionada, historial]);

  const calcularCaloriasPlato = (platoId: number | null) => {
    if (!platoId) return 0;
    const plato = platos.find((p) => p.id === platoId);
    if (!plato) return 0;
    return plato.alimentos.reduce((sum, item) => {
      const alimento = alimentos.find((a) => a.id === item.alimentoId);
      return sum + (alimento?.calorias ?? 0) * item.cantidad;
    }, 0);
  };

  const totalCaloriasDia = registrosDia.reduce(
    (sum, reg) => sum + calcularCaloriasPlato(reg.plato_id),
    0
  );

  return (
    <FlatList
      data={registrosDia}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <View style={{ gap: 12, marginBottom: 12 }}>
          <Calendar
            current={fechaSeleccionada}
            onDayPress={(day) => setFechaSeleccionada(day.dateString)}
            markedDates={fechasMarcadas}
          />
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Resumen del {fechaSeleccionada}</Text>
              <Text style={styles.cardSubtitle}>
                🔥 Total del día: {totalCaloriasDia} kcal ({registrosDia.length} comidas)
              </Text>
            </View>
          </View>
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.emptyText}>No hay comidas registradas para este día.</Text>
      }
      renderItem={({ item }) => {
        const hora = new Date(item.fecha_hora).toLocaleTimeString('es-AR', {
          hour: '2-digit',
          minute: '2-digit',
        });
        return (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.plato_nombre}</Text>
              <Text style={styles.cardSubtitle}>
                {hora} • {calcularCaloriasPlato(item.plato_id)} kcal
              </Text>
            </View>
          </View>
        );
      }}
    />
  );
}