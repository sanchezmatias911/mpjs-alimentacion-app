import { useAlimentoForm } from '@/hooks';
import { alimentacionStyles, placeholderColor } from '@/styles';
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
    <View style={alimentacionStyles.alimentoFormContainer}>
      <TextInput
        style={alimentacionStyles.input}
        placeholder="Nombre del alimento (ej: Banana)"
        placeholderTextColor={placeholderColor}
        value={form.nombre}
        onChangeText={form.setNombre}
      />

      <TextInput
        style={alimentacionStyles.input}
        placeholder="Calorías (ej: 89)"
        placeholderTextColor={placeholderColor}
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

      <View style={alimentacionStyles.formActionsRow}>
        <TouchableOpacity
          style={[
            alimentacionStyles.primaryBtnFlex,
            guardando && alimentacionStyles.btnDisabled,
          ]}
          disabled={guardando}
          onPress={form.handleGuardar}
        >
          <Text style={alimentacionStyles.primaryBtnText}>
            {guardando
              ? 'Guardando...'
              : alimentoAEditar
                ? 'Guardar cambios'
                : 'Agregar alimento'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={alimentacionStyles.secondaryBtn}
          disabled={guardando}
          onPress={() => {
            form.limpiarCampos();
            onCancelarEdicion();
          }}
        >
          <Text style={alimentacionStyles.secondaryBtnText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AlimentoForm;
