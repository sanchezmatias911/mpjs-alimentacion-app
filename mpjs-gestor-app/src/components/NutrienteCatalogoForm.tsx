import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface NutrienteCatalogoFormProps {
  onCrearNutriente: (nombre: string, unidad: string) => Promise<number>;
  onNutrienteCreado: (id: number) => void;
}

export const NutrienteCatalogoForm = ({
  onCrearNutriente,
  onNutrienteCreado,
}: NutrienteCatalogoFormProps) => {
  const [nombre, setNombre] = useState('');
  const [unidad, setUnidad] = useState('g');

  const handleCrear = async () => {
    if (!nombre.trim()) return;
    const id = await onCrearNutriente(nombre.trim(), unidad.trim() || 'g');
    onNutrienteCreado(id);
    setNombre('');
  };

  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      <TextInput
        style={[styles.input, { flex: 2 }]}
        placeholder="Nuevo nutriente (ej: Proteína)"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={[styles.input, { flex: 0.7 }]}
        placeholder="g / mg"
        value={unidad}
        onChangeText={setUnidad}
      />
      <TouchableOpacity style={styles.primaryBtn} onPress={handleCrear}>
        <Text style={styles.primaryBtnText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default NutrienteCatalogoForm;