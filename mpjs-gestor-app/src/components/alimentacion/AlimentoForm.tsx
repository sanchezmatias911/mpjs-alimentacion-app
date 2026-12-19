import { useAlimentoForm } from '@/hooks';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { colors } from '@/theme/colors';
import { AlimentoDB, AlimentoInput } from '@/types/databaseTypes/alimentacion.types';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { NutrientesEditor } from './NutrientesEditor';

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
  const form = useAlimentoForm({ alimentoAEditar, onGuardar, guardando });

  return (
    <View style={{ gap: 10, marginBottom: 18 }}>
      <TextInput
        style={styles.input}
        placeholder="Nombre del alimento (ej: Banana)"
        placeholderTextColor={colors.textMuted}
        value={form.nombre}
        onChangeText={form.setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Calorías (ej: 89)"
        placeholderTextColor={colors.textMuted}
        keyboardType="decimal-pad"
        value={form.calorias}
        onChangeText={form.setCalorias}
      />

      <NutrientesEditor
        nutrientes={form.nutrientes}
        tipo={form.tipo}
        onChangeTipo={form.setTipo}
        nutrienteNombre={form.nutrienteNombre}
        onChangeNombre={form.setNutrienteNombre}
        nutrienteGramos={form.nutrienteGramos}
        onChangeGramos={form.setNutrienteGramos}
        agregando={form.agregandoNutriente}
        onAgregar={form.handleAgregarNutriente}
        onQuitar={form.quitarNutriente}
      />

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TouchableOpacity
          style={[
            styles.primaryBtn,
            { flex: 1, paddingVertical: 12, alignItems: 'center' },
            guardando && { opacity: 0.6 },
          ]}
          disabled={guardando}
          onPress={form.handleGuardar}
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
            form.limpiarCampos();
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
