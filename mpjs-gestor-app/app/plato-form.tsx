import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { PlatoAlimentoInput } from '@/types/databaseTypes/alimentacion.types';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function PlatoFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { alimentos, platos, agregarPlato, editarPlato } = useAlimentacion();

  const platoAEditar = id ? platos.find((p) => p.id === Number(id)) ?? null : null;

  const [nombrePlato, setNombrePlato] = useState('');
  const [alimentosSeleccionados, setAlimentosSeleccionados] = useState<PlatoAlimentoInput[]>([]);

  useEffect(() => {
    if (platoAEditar) {
      setNombrePlato(platoAEditar.nombre);
      setAlimentosSeleccionados(platoAEditar.alimentos);
    }
  }, [platoAEditar]);

  const toggleAlimentoEnPlato = (alimentoId: number) => {
    setAlimentosSeleccionados((prev) => {
      const existe = prev.some((item) => item.alimentoId === alimentoId);
      if (existe) return prev.filter((item) => item.alimentoId !== alimentoId);
      return [...prev, { alimentoId, cantidad: 1 }];
    });
  };

  const cambiarCantidad = (alimentoId: number, texto: string) => {
    const valor = Number(texto);
    setAlimentosSeleccionados((prev) =>
      prev.map((item) =>
        item.alimentoId === alimentoId ? { ...item, cantidad: isNaN(valor) ? 0 : valor } : item
      )
    );
  };

  const handleGuardar = async () => {
    if (!nombrePlato.trim()) return;
    if (platoAEditar) {
      await editarPlato(platoAEditar.id, nombrePlato.trim(), alimentosSeleccionados);
    } else {
      await agregarPlato(nombrePlato.trim(), alimentosSeleccionados);
    }
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <TextInput
        style={styles.input}
        placeholder="Nombre del plato..."
        value={nombrePlato}
        onChangeText={setNombrePlato}
      />

      <Text style={styles.subLabel}>Selecciona los alimentos del plato:</Text>
      <View style={styles.chipsContainer}>
        {alimentos.length === 0 ? (
          <Text style={styles.emptyText}>Primero agrega alimentos en la sección Alimentos.</Text>
        ) : (
          alimentos.map((a) => {
            const selected = alimentosSeleccionados.some((item) => item.alimentoId === a.id);
            return (
              <TouchableOpacity
                key={a.id}
                style={[styles.chip, selected && styles.chipSelected]}
                onPress={() => toggleAlimentoEnPlato(a.id)}
              >
                <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                  {a.nombre} ({a.calorias} kcal)
                </Text>
              </TouchableOpacity>
            );
          })
        )}
      </View>

      {alimentosSeleccionados.length > 0 && (
        <View style={{ gap: 8 }}>
          <Text style={styles.subLabel}>Cantidades:</Text>
          {alimentosSeleccionados.map((item) => {
            const info = alimentos.find((a) => a.id === item.alimentoId);
            if (!info) return null;
            return (
              <View
                key={item.alimentoId}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
              >
                <Text style={[styles.cardSubtitle, { flex: 1 }]}>
                  {info.nombre} ({info.calorias * item.cantidad} kcal)
                </Text>
                <TextInput
                  style={[styles.input, { width: 80, textAlign: 'center' }]}
                  keyboardType="numeric"
                  placeholder="Cant."
                  value={item.cantidad.toString()}
                  onChangeText={(texto) => cambiarCantidad(item.alimentoId, texto)}
                />
              </View>
            );
          })}
        </View>
      )}

      <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
        <TouchableOpacity
          style={[styles.primaryBtn, { flex: 1, paddingVertical: 12, alignItems: 'center' }]}
          onPress={handleGuardar}
        >
          <Text style={styles.primaryBtnText}>
            {platoAEditar ? 'Guardar cambios' : 'Crear plato'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.primaryBtn, { backgroundColor: '#64748b', paddingVertical: 12 }]}
          onPress={() => router.back()}
        >
          <Text style={styles.primaryBtnText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}