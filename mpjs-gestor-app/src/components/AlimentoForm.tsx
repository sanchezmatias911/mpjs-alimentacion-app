import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { colors } from '@/theme/colors';
import {
  AlimentoDB,
  AlimentoInput,
  AlimentoNutriente,
  TipoNutriente,
} from '@/types/databaseTypes/alimentacion.types';
import { parseNumeroDecimal } from '@/utils/fecha';
import { useEffect, useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface AlimentoFormProps {
  alimentoAEditar: AlimentoDB | null;
  onGuardar: (datos: AlimentoInput) => Promise<void> | void;
  onCancelarEdicion: () => void;
  guardando?: boolean;
}

export const AlimentoForm = ({
  alimentoAEditar,
  onGuardar,
  onCancelarEdicion,
  guardando = false,
}: AlimentoFormProps) => {
  const { agregarNutriente } = useAlimentacion();

  const [nombre, setNombre] = useState('');
  const [calorias, setCalorias] = useState('');
  const [nutrientes, setNutrientes] = useState<AlimentoNutriente[]>([]);

  // Campos para agregar un macro/micro
  const [tipo, setTipo] = useState<TipoNutriente>('macro');
  const [nutrienteNombre, setNutrienteNombre] = useState('');
  const [nutrienteGramos, setNutrienteGramos] = useState('');
  const [agregandoNutriente, setAgregandoNutriente] = useState(false);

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
    if (agregandoNutriente) return;
    const nLimpio = nutrienteNombre.trim();
    const gramos = parseNumeroDecimal(nutrienteGramos);

    if (!nLimpio) {
      Alert.alert('Falta el nombre', 'Ingresa el nombre del nutriente.');
      return;
    }
    if (Number.isNaN(gramos) || gramos <= 0) {
      Alert.alert('Cantidad inválida', 'Ingresa un número de gramos mayor a 0.');
      return;
    }

    try {
      setAgregandoNutriente(true);
      const nutrienteGuardado = await agregarNutriente(nLimpio, tipo);

      setNutrientes((prev) => {
        const existe = prev.some((item) => item.nutrienteId === nutrienteGuardado.id);
        const nuevo: AlimentoNutriente = {
          nutrienteId: nutrienteGuardado.id,
          nombre: nutrienteGuardado.nombre,
          tipo: nutrienteGuardado.tipo,
          gramos,
        };
        if (existe) {
          return prev.map((item) =>
            item.nutrienteId === nutrienteGuardado.id ? nuevo : item
          );
        }
        return [...prev, nuevo];
      });

      setNutrienteNombre('');
      setNutrienteGramos('');
    } catch {
      Alert.alert('Error', 'No se pudo agregar el nutriente.');
    } finally {
      setAgregandoNutriente(false);
    }
  };

  const quitarNutriente = (nutrienteId: number) => {
    setNutrientes((prev) => prev.filter((item) => item.nutrienteId !== nutrienteId));
  };

  const handleGuardar = async () => {
    if (guardando) return;
    if (!nombre.trim()) {
      Alert.alert('Falta el nombre', 'Ingresa el nombre del alimento.');
      return;
    }

    const kcalParsed = calorias.trim() ? parseNumeroDecimal(calorias) : 0;
    if (Number.isNaN(kcalParsed) || kcalParsed < 0) {
      Alert.alert('Calorías inválidas', 'Ingresa un valor numérico válido (0 o mayor).');
      return;
    }

    await onGuardar({
      nombre: nombre.trim(),
      calorias: kcalParsed,
      nutrientes,
    });
  };

  const macros = nutrientes.filter((n) => n.tipo === 'macro');
  const micros = nutrientes.filter((n) => n.tipo === 'micro');

  return (
    <View style={{ gap: 10, marginBottom: 18 }}>
      <TextInput
        style={styles.input}
        placeholder="Nombre del alimento (ej: Banana)"
        placeholderTextColor={colors.textMuted}
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Calorías (ej: 89)"
        placeholderTextColor={colors.textMuted}
        keyboardType="decimal-pad"
        value={calorias}
        onChangeText={setCalorias}
      />

      <View style={styles.formSectionCard}>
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
            placeholderTextColor={colors.textMuted}
            value={nutrienteNombre}
            onChangeText={setNutrienteNombre}
          />
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Gramos"
            placeholderTextColor={colors.textMuted}
            keyboardType="decimal-pad"
            value={nutrienteGramos}
            onChangeText={setNutrienteGramos}
          />
          <TouchableOpacity
            style={[styles.primaryBtn, agregandoNutriente && { opacity: 0.6 }]}
            disabled={agregandoNutriente}
            onPress={handleAgregarNutriente}
          >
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
              : alimentoAEditar
                ? 'Guardar cambios'
                : 'Agregar alimento'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryBtn, { paddingVertical: 12 }]}
          disabled={guardando}
          onPress={() => {
            limpiarCampos();
            onCancelarEdicion();
          }}
        >
          <Text style={styles.secondaryBtnText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AlimentoForm;
