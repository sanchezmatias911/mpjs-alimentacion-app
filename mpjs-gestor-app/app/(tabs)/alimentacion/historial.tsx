import { CalorieBadge, ErrorBanner, LoadingView } from '@/components';
import { useHistorial } from '@/hooks';
import { alimentacionStyles, calendarTheme } from '@/styles';
import { formatFechaCorta, formatHora } from '@/utils/fecha';
import { formatearKcal } from '@/utils/nutricion';
import { FlatList, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function HistorialScreen() {
  const {
    fechaSeleccionada,
    setFechaSeleccionada,
    registrosDia,
    fechasMarcadas,
    totalCaloriasDia,
    errorCarga,
    cargando,
    obtenerCaloriasRegistro,
  } = useHistorial();

  if (cargando) return <LoadingView />;

  return (
    <FlatList
      data={registrosDia}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={alimentacionStyles.content}
      ListHeaderComponent={
        <View style={alimentacionStyles.headerStack}>
          <View style={alimentacionStyles.calendarCard}>
            <Calendar
              current={fechaSeleccionada}
              onDayPress={(day) => setFechaSeleccionada(day.dateString)}
              markedDates={fechasMarcadas}
              theme={calendarTheme}
            />
          </View>

          {errorCarga && <ErrorBanner message={errorCarga} />}

          <View style={alimentacionStyles.card}>
            <View style={alimentacionStyles.cardBody}>
              <Text style={alimentacionStyles.cardTitle}>
                Resumen del {formatFechaCorta(fechaSeleccionada)}
              </Text>
              <CalorieBadge
                calorias={totalCaloriasDia}
                suffix={`${registrosDia.length} comidas`}
              />
            </View>
          </View>
        </View>
      }
      ListEmptyComponent={
        <Text style={alimentacionStyles.emptyText}>
          No hay comidas registradas para este día.
        </Text>
      }
      renderItem={({ item }) => (
        <View style={alimentacionStyles.card}>
          <View style={alimentacionStyles.cardBody}>
            <Text style={alimentacionStyles.cardTitle}>{item.plato_nombre}</Text>
            <Text style={alimentacionStyles.cardSubtitle}>
              {formatHora(item.fecha_hora)} • {formatearKcal(obtenerCaloriasRegistro(item))} kcal
            </Text>
          </View>
        </View>
      )}
    />
  );
}
