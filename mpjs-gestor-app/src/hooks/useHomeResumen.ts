import { useAlimentacion } from '@/context/AlimentacionContext';
import {
  formatFechaLarga,
  formatHora,
  getLocalDateKeyFromISO,
  toLocalDateKey,
} from '@/utils/fecha';
import { calcularCaloriasRegistro } from '@/utils/nutricion';
import { useEffect, useMemo, useState } from 'react';

export function useHomeResumen() {
  const { platos, platosMap, alimentosMap, historial, cargando, error } = useAlimentacion();
  const [ahora, setAhora] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setAhora(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const hoyKey = toLocalDateKey(ahora);

  const { comidasHoyCount, caloriasHoy } = useMemo(() => {
    const comidasHoy = historial.filter(
      (reg) => (reg.fecha_local || getLocalDateKeyFromISO(reg.fecha_hora)) === hoyKey
    );
    const total = comidasHoy.reduce(
      (sum, reg) => sum + calcularCaloriasRegistro(reg, platosMap, alimentosMap),
      0
    );
    return { comidasHoyCount: comidasHoy.length, caloriasHoy: total };
  }, [historial, hoyKey, platosMap, alimentosMap]);

  return {
    fechaTexto: formatFechaLarga(ahora),
    horaTexto: formatHora(ahora),
    caloriasHoy,
    comidasHoyCount,
    platosGuardadosCount: platos.length,
    cargando,
    error,
  };
}
