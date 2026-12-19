import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { colors } from '@/theme/colors';
import { PlatoAlimentoInput } from '@/types/databaseTypes/alimentacion.types';
import { parseNumeroDecimal } from '@/utils/fecha';
import { formatearKcal } from '@/utils/nutricion';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function PlatoFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { alimentos, alimentosMap, platosMap, agregarPlato, editarPlato } = useAlimentacion();

  const platoAEditar = id ? platosMap.get(Number(id)) ?? null : null;

  const [nombrePlato, setNombrePlato] = useState('');
  const [seleccionIds, setSeleccionIds] = useState<number[]>([]);
  const [cantidadesTexto, setCantidadesTexto] = useState<Record<number, string>>({});
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (platoAEditar) {
      setNombrePlato(platoAEditar.nombre);
      setSeleccionIds(platoAEditar.alimentos.map((item) => item.alimentoId));
      const mapaCantidades: Record<number, string> = {};
      for (const item of platoAEditar.alimentos) {
        mapaCantidades[item.alimentoId] = item.cantidad.toString();
      }
      setCantidadesTexto(mapaCantidades);
    }
  }, [platoAEditar]);

  const toggleAlimentoEnPlato = (alimentoId: number) => {
    const yaSeleccionado = seleccionIds.includes(alimentoId);
    if (yaSeleccionado) {
      setSeleccionIds((prev) => prev.filter((itemId) => itemId !== alimentoId));
      setCantidadesTexto((cantPrev) => {
        const copia = { ...cantPrev };
        delete copia[alimentoId];
        return copia;
      });
    } else {
      setSeleccionIds((prev) => (prev.includes(alimentoId) ? prev : [...prev, alimentoId]));
      setCantidadesTexto((cantPrev) => ({
        ...cantPrev,
        [alimentoId]: cantPrev[alimentoId] ?? '1',
      }));
    }
  };

  const cambiarCantidad = (alimentoId: number, texto: string) => {
    setCantidadesTexto((prev) => ({ ...prev, [alimentoId]: texto }));
  };

  const handleGuardar = async () => {
    if (guardando) return;
    if (!nombrePlato.trim()) {
      Alert.alert('Falta el nombre', 'Ingresa el nombre del plato.');
      return;
    }

    const items: PlatoAlimentoInput[] = [];
    for (const alimentoId of seleccionIds) {
      const texto = cantidadesTexto[alimentoId] ?? '';
      const cantidad = parseNumeroDecimal(texto);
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

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ padding: 16, gap: 12 }}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          style={styles.input}
          placeholder="Nombre del plato..."
          placeholderTextColor={colors.textMuted}
          value={nombrePlato}
          onChangeText={setNombrePlato}
        />

        <Text style={styles.subLabel}>Selecciona los alimentos del plato:</Text>
        <View style={styles.chipsContainer}>
          {alimentos.length === 0 ? (
            <Text style={styles.emptyText}>
              Primero agrega alimentos en la sección Alimentos.
            </Text>
          ) : (
            alimentos.map((a) => {
              const selected = seleccionIds.includes(a.id);
              return (
                <TouchableOpacity
                  key={a.id}
                  style={[styles.chip, selected && styles.chipSelected]}
                  onPress={() => toggleAlimentoEnPlato(a.id)}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                    {a.nombre} ({formatearKcal(a.calorias)} kcal)
                  </Text>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {seleccionIds.length > 0 && (
          <View style={{ gap: 8 }}>
            <Text style={styles.subLabel}>Cantidades:</Text>
            {seleccionIds.map((alimentoId) => {
              const info = alimentosMap.get(alimentoId);
              if (!info) return null;
              const texto = cantidadesTexto[alimentoId] ?? '1';
              const parsed = parseNumeroDecimal(texto);
              const kcalParcial = Number.isNaN(parsed) || parsed < 0 ? 0 : info.calorias * parsed;

              return (
                <View
                  key={alimentoId}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
                >
                  <Text style={[styles.cardSubtitle, { flex: 1 }]}>
                    {info.nombre} ({formatearKcal(kcalParcial)} kcal)
                  </Text>
                  <TextInput
                    style={[styles.input, { flex: 0, width: 80, textAlign: 'center' }]}
                    keyboardType="decimal-pad"
                    placeholder="Cant."
                    placeholderTextColor={colors.textMuted}
                    value={texto}
                    onChangeText={(valor) => cambiarCantidad(alimentoId, valor)}
                  />
                </View>
              );
            })}
          </View>
        )}

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <TouchableOpacity
            style={[
              styles.primaryBtn,
              { flex: 1, paddingVertical: 12, alignItems: 'center' },
              guardando && { opacity: 0.6 },
            ]}
            disabled={guardando}
            onPress={handleGuardar}
          >
            <Text style={styles.primaryBtnText}>
              {guardando
                ? 'Guardando...'
                : platoAEditar
                  ? 'Guardar cambios'
                  : 'Crear plato'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryBtn, { paddingVertical: 12 }]}
            disabled={guardando}
            onPress={() => router.back()}
          >
            <Text style={styles.secondaryBtnText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
