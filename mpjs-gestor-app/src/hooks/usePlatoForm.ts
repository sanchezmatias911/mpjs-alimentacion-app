import { useAlimentacion } from '@/context/AlimentacionContext';
import { PlatoAlimentoInput } from '@/types/databaseTypes/alimentacion.types';
import { parseNumeroDecimal } from '@/utils/fecha';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

export function usePlatoForm(idParam?: string) {
  const router = useRouter();
  const { alimentos, alimentosMap, platosMap, agregarPlato, editarPlato } = useAlimentacion();

  const platoAEditar = idParam ? platosMap.get(Number(idParam)) ?? null : null;

  const [nombrePlato, setNombrePlato] = useState('');
  const [seleccionIds, setSeleccionIds] = useState<number[]>([]);
  const [cantidadesTexto, setCantidadesTexto] = useState<Record<number, string>>({});
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!platoAEditar) return;
    setNombrePlato(platoAEditar.nombre);
    setSeleccionIds(platoAEditar.alimentos.map((item) => item.alimentoId));
    const mapaCantidades: Record<number, string> = {};
    for (const item of platoAEditar.alimentos) {
      mapaCantidades[item.alimentoId] = item.cantidad.toString();
    }
    setCantidadesTexto(mapaCantidades);
  }, [platoAEditar]);

  const toggleAlimento = (alimentoId: number) => {
    const yaSeleccionado = seleccionIds.includes(alimentoId);
    if (yaSeleccionado) {
      setSeleccionIds((prev) => prev.filter((itemId) => itemId !== alimentoId));
      setCantidadesTexto((prev) => {
        const copia = { ...prev };
        delete copia[alimentoId];
        return copia;
      });
      return;
    }

    setSeleccionIds((prev) => (prev.includes(alimentoId) ? prev : [...prev, alimentoId]));
    setCantidadesTexto((prev) => ({
      ...prev,
      [alimentoId]: prev[alimentoId] ?? '1',
    }));
  };

  const cambiarCantidad = (alimentoId: number, texto: string) => {
    setCantidadesTexto((prev) => ({ ...prev, [alimentoId]: texto }));
  };

  const guardar = async () => {
    if (guardando) return;
    if (!nombrePlato.trim()) {
      Alert.alert('Falta el nombre', 'Ingresa el nombre del plato.');
      return;
    }

    const items: PlatoAlimentoInput[] = [];
    for (const alimentoId of seleccionIds) {
      const cantidad = parseNumeroDecimal(cantidadesTexto[alimentoId] ?? '');
      if (Number.isNaN(cantidad) || cantidad <= 0) {
        const nombreAlimento = alimentosMap.get(alimentoId)?.nombre ?? 'seleccionado';
        Alert.alert(
          'Cantidad inválida',
          `Ingresa una cantidad mayor a 0 para "${nombreAlimento}".`
        );
        return;
      }
      items.push({ alimentoId, cantidad });
    }

    try {
      setGuardando(true);
      if (platoAEditar) {
        await editarPlato(platoAEditar.id, nombrePlato.trim(), items);
      } else {
        await agregarPlato(nombrePlato.trim(), items);
      }
      router.back();
    } catch {
      Alert.alert('Error', 'No se pudo guardar el plato. Intenta nuevamente.');
    } finally {
      setGuardando(false);
    }
  };

  return {
    alimentos,
    alimentosMap,
    platoAEditar,
    nombrePlato,
    setNombrePlato,
    seleccionIds,
    cantidadesTexto,
    guardando,
    toggleAlimento,
    cambiarCantidad,
    guardar,
    cancelar: () => router.back(),
  };
}
