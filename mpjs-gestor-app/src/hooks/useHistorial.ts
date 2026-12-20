import { useAlimentacion } from '@/context/AlimentacionContext';
import { HistorialService } from '@/database/service';
import { colors } from '@/theme/colors';
import { RegistroComidaDB } from '@/types/databaseTypes/alimentacion.types';
import { toLocalDateKey } from '@/utils/fecha';
import { calcularCaloriasRegistro } from '@/utils/nutricion';
import { ComponentProps, useEffect, useMemo, useState } from 'react';
import { Calendar } from 'react-native-calendars';

export type MarkedDatesMap = NonNullable<ComponentProps<typeof Calendar>['markedDates']>;

export function useHistorial() {
  const { platosMap, alimentosMap, historial, cargando } = useAlimentacion();
  const [fechaSeleccionada, setFechaSeleccionada] = useState(() => toLocalDateKey());
  const [registrosDia, setRegistrosDia] = useState<RegistroComidaDB[]>([]);
  const [fechasMarcadas, setFechasMarcadas] = useState<MarkedDatesMap>({});
  const [errorCarga, setErrorCarga] = useState<string | null>(null);

  useEffect(() => {
    if (cargando) return;
    let activo = true;

    const cargar = async () => {
      try {
        const [fechas, registros] = await Promise.all([
          HistorialService.getFechasConRegistros(),
          HistorialService.getPorFecha(fechaSeleccionada),
        ]);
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
        setRegistrosDia(registros);
        setErrorCarga(null);
      } catch {
        if (activo) {
          setErrorCarga('No se pudo cargar el historial. Intenta nuevamente.');
        }
      }
    };

    cargar();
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

  const obtenerCaloriasRegistro = (reg: RegistroComidaDB) =>
    calcularCaloriasRegistro(reg, platosMap, alimentosMap);

  return {
    fechaSeleccionada,
    setFechaSeleccionada,
    registrosDia,
    fechasMarcadas,
    totalCaloriasDia,
    errorCarga,
    cargando,
    obtenerCaloriasRegistro,
  };
}
