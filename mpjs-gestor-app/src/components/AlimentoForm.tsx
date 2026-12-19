import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { AlimentoDB, AlimentoInput } from '@/types/databaseTypes/alimentacion.types';
import { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface AlimentoFormProps {
  alimentoAEditar: AlimentoDB | null;
  onGuardar: (datos: AlimentoInput) => void;
  onCancelarEdicion: () => void;
}

export const AlimentoForm = ({
  alimentoAEditar,
  onGuardar,
  onCancelarEdicion,
}: AlimentoFormProps) => {
  const { nutrientes: catalogoNutrientes, agregarNutriente } = useAlimentacion();

  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [peso, setPeso] = useState('');
  const [calorias, setCalorias] = useState('');
  const [nutrientesIds, setNutrientesIds] = useState<number[]>([]);
  const [nuevoNutriente, setNuevoNutriente] = useState('');

  useEffect(() => {
  if (alimentoAEditar) {
    setNombre(alimentoAEditar.nombre);
    setCalorias(alimentoAEditar.calorias.toString());
    setNutrientesIds((alimentoAEditar.nutrientes ?? []).map((n) => n.id));
  } else {
    limpiarCampos();
  }
}, [alimentoAEditar]);

  const limpiarCampos = () => {
    setNombre('');
    setCantidad('');
    setPeso('');
    setCalorias('');
    setNutrientesIds([]);
    setNuevoNutriente('');
  };

  const toggleNutriente = (id: number) => {
    setNutrientesIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCrearNutriente = async () => {
    if (!nuevoNutriente.trim()) return;
    const id = await agregarNutriente(nuevoNutriente.trim());
    setNutrientesIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setNuevoNutriente('');
  };

  const handleGuardar = () => {
  if (!nombre.trim()) return;
  onGuardar({
    nombre: nombre.trim(),
    calorias: Number(calorias) || 0,
    nutrientesIds,
  });
  limpiarCampos();
};

  return (
    <View style={{ gap: 10, marginBottom: 18 }}>
      <TextInput
        style={styles.input}
        placeholder="Nombre del alimento (ej: Pollo)"
        value={nombre}
        onChangeText={setNombre}
      />

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Cantidad (ej: 2 pechugas)"
          value={cantidad}
          onChangeText={setCantidad}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Peso (ej: 200g)"
          value={peso}
          onChangeText={setPeso}
        />
      </View>

      <TextInput
        style={styles.input}
        placeholder="Calorías (ej: 330)"
        keyboardType="numeric"
        value={calorias}
        onChangeText={setCalorias}
      />

      <View style={{ gap: 8 }}>
        <Text style={styles.subLabel}>Nutrientes que aporta</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Agregar nutriente (ej: Proteína)"
            value={nuevoNutriente}
            onChangeText={setNuevoNutriente}
          />
          <TouchableOpacity style={styles.primaryBtn} onPress={handleCrearNutriente}>
            <Text style={styles.primaryBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        {catalogoNutrientes.length > 0 && (
          <View style={styles.chipsContainer}>
            {catalogoNutrientes.map((n) => {
              const selected = nutrientesIds.includes(n.id);
              return (
                <TouchableOpacity
                  key={n.id}
                  style={[styles.chip, selected && styles.chipSelected]}
                  onPress={() => toggleNutriente(n.id)}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                    {n.nombre}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TouchableOpacity
          style={[styles.primaryBtn, { flex: 1, paddingVertical: 12, alignItems: 'center' }]}
          onPress={handleGuardar}
        >
          <Text style={styles.primaryBtnText}>
            {alimentoAEditar ? 'Guardar cambios' : 'Agregar alimento'}
          </Text>
        </TouchableOpacity>

        {alimentoAEditar && (
          <TouchableOpacity
            style={[styles.primaryBtn, { backgroundColor: '#64748b', paddingVertical: 12 }]}
            onPress={() => {
              limpiarCampos();
              onCancelarEdicion();
            }}
          >
            <Text style={styles.primaryBtnText}>Cancelar</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default AlimentoForm;