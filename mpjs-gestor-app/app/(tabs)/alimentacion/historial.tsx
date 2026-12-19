import { CalorieBadge, ErrorBanner, LoadingView } from '@/components';
import { useHistorial } from '@/hooks';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { colors } from '@/theme/colors';
import { formatFechaCorta, formatHora } from '@/utils/fecha';
import { formatearKcal } from '@/utils/nutricion';
import { FlatList, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';

const calendarTheme = {
  backgroundColor: colors.surface,
  calendarBackground: colors.surface,
  textSectionTitleColor: colors.textMuted,
  selectedDayBackgroundColor: colors.primary,
  selectedDayTextColor: colors.textInverse,
  todayTextColor: colors.calories,
  dayTextColor: colors.textPrimary,
  textDisabledColor: colors.borderStrong,
  dotColor: colors.primary,
  selectedDotColor: colors.textInverse,
  arrowColor: colors.primary,
  monthTextColor: colors.textPrimary,
  textMonthFontWeight: '700' as const,
};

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
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <View style={{ gap: 12, marginBottom: 12 }}>
          <View style={styles.calendarCard}>
            <Calendar
              current={fechaSeleccionada}
              onDayPress={(day) => setFechaSeleccionada(day.dateString)}
              markedDates={fechasMarcadas}
              theme={calendarTheme}
            />
          </View>

          {errorCarga && <ErrorBanner message={errorCarga} />}

          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>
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
        <Text style={styles.emptyText}>No hay comidas registradas para este día.</Text>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item.plato_nombre}</Text>
            <Text style={styles.cardSubtitle}>
              {formatHora(item.fecha_hora)} • {formatearKcal(obtenerCaloriasRegistro(item))} kcal
            </Text>
          </View>
        </View>
      )}
    />
  );
}
