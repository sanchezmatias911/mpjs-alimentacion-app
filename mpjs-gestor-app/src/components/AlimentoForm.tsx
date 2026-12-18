import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import {
    AlimentoDB,
    AlimentoInput,
    AlimentoNutriente,
} from '@/types/databaseTypes/alimentacion.types';
import { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import NutrienteCatalogoForm from './NutrienteCatalogoForm';
import NutrienteSelector from './NutrienteSelector';
import NutrientesAsignadosList from './NutrientesAsignadosList';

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
  const [calorias, setCalorias] = useState('');
  const [nutrientesSeleccionados, setNutrientesSeleccionados] = useState<AlimentoNutriente[]>([]);
  const [nutrienteActivoId, setNutrienteActivoId] = useState<number | null>(null);

  useEffect(() => {
    if (alimentoAEditar) {
      setNombre(alimentoAEditar.nombre);
      setCantidad(alimentoAEditar.cantidad);
      setCalorias(alimentoAEditar.calorias.toString());
      setNutrientesSeleccionados(alimentoAEditar.nutrientes ?? []);
    } else {
      limpiarCampos();
    }
  }, [alimentoAEditar]);

  const limpiarCampos = () => {
    setNombre('');
    setCantidad('');
    setCalorias('');
    setNutrientesSeleccionados([]);
    setNutrienteActivoId(null);
  };

  const handleSumarNutriente = (nuevo: AlimentoNutriente) => {
    setNutrientesSeleccionados((prev) => {
      const existe = prev.some((item) => item.nutrienteId === nuevo.nutrienteId);
      if (existe) {
        return prev.map((item) =>
          item.nutrienteId === nuevo.nutrienteId ? nuevo : item
        );
      }
      return [...prev, nuevo];
    });
  };

  const handleQuitarNutriente = (nutrienteId: number) => {
    setNutrientesSeleccionados((prev) =>
      prev.filter((item) => item.nutrienteId !== nutrienteId)
    );
  };

  const handleGuardar = () => {
    if (!nombre.trim()) return;
    onGuardar({
      nombre: nombre.trim(),
      cantidad: cantidad.trim(),
      calorias: Number(calorias) || 0,
      nutrientes: nutrientesSeleccionados,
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
          placeholder="Cantidad (ej: 150g)"
          value={cantidad}
          onChangeText={setCantidad}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Calorías (ej: 250)"
          keyboardType="numeric"
          value={calorias}
          onChangeText={setCalorias}
        />
      </View>

      <View
        style={{
          padding: 12,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: '#cbd5e1',
          gap: 8,
        }}
      >
        <Text style={styles.subLabel}>Nutrientes que aporta</Text>

        <NutrienteCatalogoForm
          onCrearNutriente={agregarNutriente}
          onNutrienteCreado={setNutrienteActivoId}
        />

        <NutrienteSelector
          catalogo={catalogoNutrientes}
          nutrienteActivoId={nutrienteActivoId}
          onSelectNutriente={setNutrienteActivoId}
          onSumar={handleSumarNutriente}
        />

        <NutrientesAsignadosList
          nutrientes={nutrientesSeleccionados}
          onQuitar={handleQuitarNutriente}
        />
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