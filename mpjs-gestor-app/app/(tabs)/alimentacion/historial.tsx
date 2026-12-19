import { useAlimentacion } from '@/context/AlimentacionContext';
import { HistorialService } from '@/database/service';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { colors } from '@/theme/colors';
import { RegistroComidaDB } from '@/types/databaseTypes/alimentacion.types';
import { formatFechaCorta, formatHora, toLocalDateKey } from '@/utils/fecha';
import { calcularCaloriasRegistro, formatearKcal } from '@/utils/nutricion';
import { ComponentProps, useEffect, useMemo, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';

type MarkedDatesMap = NonNullable<ComponentProps<typeof Calendar>['markedDates']>;

export default function HistorialScreen() {
  const { platosMap, alimentosMap, historial, cargando } = useAlimentacion();
  const hoyKey = toLocalDateKey();

  const [fechaSeleccionada, setFechaSeleccionada] = useState(hoyKey);
  const [registrosDia, setRegistrosDia] = useState<RegistroComidaDB[]>([]);
  const [fechasMarcadas, setFechasMarcadas] = useState<MarkedDatesMap>({});
  const [errorCarga, setErrorCarga] = useState<string | null>(null);

  useEffect(() => {
    if (cargando) return;
    let activo = true;

    const cargarFechas = async () => {
      try {
        const fechas = await HistorialService.getFechasConRegistros();
        if (!activo) return;
        const marks: MarkedDatesMap = {};
        for (const f of fechas) {
          marks[f] = { marked: true, dotColor: colors.primary };
        }
        marks[fechaSeleccionada] = {
          ...marks[fechaSeleccionada],
          selected: true,
          selectedColor: colors.primary,
        };
        setFechasMarcadas(marks);
        setErrorCarga(null);
      } catch {
        if (activo) setErrorCarga('No se pudieron cargar las fechas del historial.');
      }
    };

    cargarFechas();
    return () => {
      activo = false;
    };
  }, [cargando, fechaSeleccionada, historial]);

  useEffect(() => {
    if (cargando) return;
    let activo = true;

    const cargarDia = async () => {
      try {
        const data = await HistorialService.getPorFecha(fechaSeleccionada);
        if (!activo) return;
        setRegistrosDia(data);
        setErrorCarga(null);
      } catch {
        if (activo) setErrorCarga('No se pudieron cargar las comidas del día.');
      }
    };

    cargarDia();
    return () => {
      activo = false;
    };
  }, [cargando, fechaSeleccionada, historial]);

  const totalCaloriasDia = useMemo(
    () =>
      registrosDia.reduce(
        (sum, reg) => sum + calcularCaloriasRegistro(reg, platosMap, alimentosMap),
        0
      ),
    [registrosDia, platosMap, alimentosMap]
  );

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
              theme={{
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
                textMonthFontWeight: '700',
              }}
            />
          </View>
          {errorCarga && (
            <View style={styles.errorCard}>
              <Text style={styles.errorText}>{errorCarga}</Text>
            </View>
          )}
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>
                Resumen del {formatFechaCorta(fechaSeleccionada)}
              </Text>
              <View style={styles.calorieBadge}>
                <Text style={styles.calorieBadgeText}>
                  🔥 {formatearKcal(totalCaloriasDia)} kcal • {registrosDia.length} comidas
                </Text>
              </View>
            </View>
          </View>
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.emptyText}>No hay comidas registradas para este día.</Text>
      }
      renderItem={({ item }) => {
        const kcal = calcularCaloriasRegistro(item, platosMap, alimentosMap);
        return (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.plato_nombre}</Text>
              <Text style={styles.cardSubtitle}>
                {formatHora(item.fecha_hora)} • {formatearKcal(kcal)} kcal
              </Text>
            </View>
          </View>
        );
      }}
    />
  );
}
