import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { AlimentoNutriente, NutrienteDB } from '@/types/databaseTypes/alimentacion.types';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface NutrienteSelectorProps {
  catalogo: NutrienteDB[];
  nutrienteActivoId: number | null;
  onSelectNutriente: (id: number | null) => void;
  onSumar: (nutriente: AlimentoNutriente) => void;
}

export const NutrienteSelector = ({
  catalogo,
  nutrienteActivoId,
  onSelectNutriente,
  onSumar,
}: NutrienteSelectorProps) => {
  const [cantidad, setCantidad] = useState('');

  const handleSumar = () => {
    if (nutrienteActivoId === null) return;
    const valor = Number(cantidad);
    if (isNaN(valor) || valor <= 0) return;

    const info = catalogo.find((n) => n.id === nutrienteActivoId);
    if (!info) return;

    onSumar({
      nutrienteId: info.id,
      nombre: info.nombre,
      unidad: info.unidad,
      cantidad: valor,
    });

    onSelectNutriente(null);
    setCantidad('');
  };

  if (catalogo.length === 0) return null;

  return (
    <View style={{ gap: 8 }}>
      <View style={styles.chipsContainer}>
        {catalogo.map((n) => {
          const activo = nutrienteActivoId === n.id;
          return (
            <TouchableOpacity
              key={n.id}
              style={[styles.chip, activo && styles.chipSelected]}
              onPress={() => onSelectNutriente(activo ? null : n.id)}
            >
              <Text style={[styles.chipText, activo && styles.chipTextSelected]}>
                {n.nombre} ({n.unidad})
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {nutrienteActivoId !== null && (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Cantidad que aporta..."
            keyboardType="numeric"
            value={cantidad}
            onChangeText={setCantidad}
          />
          <TouchableOpacity style={styles.primaryBtn} onPress={handleSumar}>
            <Text style={styles.primaryBtnText}>Sumar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default NutrienteSelector;