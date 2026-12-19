import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import {
  AlimentoDB,
  AlimentoInput,
  AlimentoNutriente,
  TipoNutriente,
} from '@/types/databaseTypes/alimentacion.types';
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
  const { agregarNutriente } = useAlimentacion();

  const [nombre, setNombre] = useState('');
  const [calorias, setCalorias] = useState('');
  const [nutrientes, setNutrientes] = useState<AlimentoNutriente[]>([]);

  // Campos para agregar un macro/micro
  const [tipo, setTipo] = useState<TipoNutriente>('macro');
  const [nutrienteNombre, setNutrienteNombre] = useState('');
  const [nutrienteGramos, setNutrienteGramos] = useState('');

  useEffect(() => {
    if (alimentoAEditar) {
      setNombre(alimentoAEditar.nombre);
      setCalorias(alimentoAEditar.calorias.toString());
      setNutrientes(alimentoAEditar.nutrientes ?? []);
    } else {
      limpiarCampos();
    }
  }, [alimentoAEditar]);

  const limpiarCampos = () => {
    setNombre('');
    setCalorias('');
    setNutrientes([]);
    setNutrienteNombre('');
    setNutrienteGramos('');
  };

  const handleAgregarNutriente = async () => {
    const nLimpio = nutrienteNombre.trim();
    const gramos = Number(nutrienteGramos);
    if (!nLimpio || isNaN(gramos) || gramos <= 0) return;

    const nutrienteId = await agregarNutriente(nLimpio, tipo);

    setNutrientes((prev) => {
      const existe = prev.some((item) => item.nutrienteId === nutrienteId);
      const nuevo: AlimentoNutriente = {
        nutrienteId,
        nombre: nLimpio,
        tipo,
        gramos,
      };
      if (existe) {
        return prev.map((item) => (item.nutrienteId === nutrienteId ? nuevo : item));
      }
      return [...prev, nuevo];
    });

    setNutrienteNombre('');
    setNutrienteGramos('');
  };

  const quitarNutriente = (nutrienteId: number) => {
    setNutrientes((prev) => prev.filter((item) => item.nutrienteId !== nutrienteId));
  };

  const handleGuardar = () => {
    if (!nombre.trim()) return;
    onGuardar({
      nombre: nombre.trim(),
      calorias: Number(calorias) || 0,
      nutrientes,
    });
    limpiarCampos();
  };

  const macros = nutrientes.filter((n) => n.tipo === 'macro');
  const micros = nutrientes.filter((n) => n.tipo === 'micro');

  return (
    <View style={{ gap: 10, marginBottom: 18 }}>
      <TextInput
        style={styles.input}
        placeholder="Nombre del alimento (ej: Banana)"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Calorías (ej: 89)"
        keyboardType="numeric"
        value={calorias}
        onChangeText={setCalorias}
      />

      <View
        style={{
          gap: 8,
          padding: 10,
          borderWidth: 1,
          borderColor: '#cbd5e1',
          borderRadius: 10,
        }}
      >
        <Text style={styles.subLabel}>Agregar Macro / Micronutriente</Text>

        {/* Selector Macro / Micro */}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity
            style={[styles.chip, tipo === 'macro' && styles.chipSelected]}
            onPress={() => setTipo('macro')}
          >
            <Text style={[styles.chipText, tipo === 'macro' && styles.chipTextSelected]}>
              Macronutriente
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.chip, tipo === 'micro' && styles.chipSelected]}
            onPress={() => setTipo('micro')}
          >
            <Text style={[styles.chipText, tipo === 'micro' && styles.chipTextSelected]}>
              Micronutriente
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', gap: 6 }}>
          <TextInput
            style={[styles.input, { flex: 2 }]}
            placeholder={tipo === 'macro' ? 'Ej: Proteína' : 'Ej: Potasio'}
            value={nutrienteNombre}
            onChangeText={setNutrienteNombre}
          />
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Gramos"
            keyboardType="numeric"
            value={nutrienteGramos}
            onChangeText={setNutrienteGramos}
          />
          <TouchableOpacity style={styles.primaryBtn} onPress={handleAgregarNutriente}>
            <Text style={styles.primaryBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Lista visible de nutrientes agregados */}
        {macros.length === 0 && micros.length === 0 && (
          <Text style={styles.emptyText}>Aún no agregaste nutrientes.</Text>
        )}

        {macros.length > 0 && (
          <View style={{ gap: 4 }}>
            <Text style={styles.subLabel}>Macronutrientes agregados:</Text>
            {macros.map((n) => (
              <View
                key={n.nutrienteId}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingVertical: 2,
                }}
              >
                <Text style={styles.cardSubtitle}>
                  • {n.nombre}: {n.gramos} g
                </Text>
                <TouchableOpacity onPress={() => quitarNutriente(n.nutrienteId)}>
                  <Text style={styles.deleteText}>Quitar</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {micros.length > 0 && (
          <View style={{ gap: 4 }}>
            <Text style={styles.subLabel}>Micronutrientes agregados:</Text>
            {micros.map((n) => (
              <View
                key={n.nutrienteId}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingVertical: 2,
                }}
              >
                <Text style={styles.cardSubtitle}>
                  • {n.nombre}: {n.gramos} g
                </Text>
                <TouchableOpacity onPress={() => quitarNutriente(n.nutrienteId)}>
                  <Text style={styles.deleteText}>Quitar</Text>
                </TouchableOpacity>
              </View>
            ))}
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

        <TouchableOpacity
          style={[styles.primaryBtn, { backgroundColor: '#64748b', paddingVertical: 12 }]}
          onPress={() => {
            limpiarCampos();
            onCancelarEdicion();
          }}
        >
          <Text style={styles.primaryBtnText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AlimentoForm;