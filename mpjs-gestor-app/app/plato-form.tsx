import { usePlatoForm } from '@/hooks';
import { alimentacionStyles, placeholderColor } from '@/styles';
import { parseNumeroDecimal } from '@/utils/fecha';
import { formatearKcal } from '@/utils/nutricion';
import { useLocalSearchParams } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function PlatoFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const form = usePlatoForm(id);

  return (
    <KeyboardAvoidingView
      style={alimentacionStyles.flexFill}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={alimentacionStyles.formScrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          style={alimentacionStyles.input}
          placeholder="Nombre del plato..."
          placeholderTextColor={placeholderColor}
          value={form.nombrePlato}
          onChangeText={form.setNombrePlato}
        />

        <Text style={alimentacionStyles.subLabel}>Selecciona los alimentos del plato:</Text>
        <View style={alimentacionStyles.chipsContainer}>
          {form.alimentos.length === 0 ? (
            <Text style={alimentacionStyles.emptyText}>
              Primero agrega alimentos en la sección Alimentos.
            </Text>
          ) : (
            form.alimentos.map((a) => {
              const selected = form.seleccionIds.includes(a.id);
              return (
                <TouchableOpacity
                  key={a.id}
                  style={[alimentacionStyles.chip, selected && alimentacionStyles.chipSelected]}
                  onPress={() => form.toggleAlimento(a.id)}
                >
                  <Text
                    style={[
                      alimentacionStyles.chipText,
                      selected && alimentacionStyles.chipTextSelected,
                    ]}
                  >
                    {a.nombre} ({formatearKcal(a.calorias)} kcal)
                  </Text>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {form.seleccionIds.length > 0 && (
          <View style={alimentacionStyles.formSectionCard}>
            <Text style={alimentacionStyles.subLabel}>Cantidades:</Text>
            {form.seleccionIds.map((alimentoId) => {
              const info = form.alimentosMap.get(alimentoId);
              if (!info) return null;
              const texto = form.cantidadesTexto[alimentoId] ?? '1';
              const parsed = parseNumeroDecimal(texto);
              const kcalParcial =
                Number.isNaN(parsed) || parsed < 0 ? 0 : info.calorias * parsed;

              return (
                <View key={alimentoId} style={alimentacionStyles.cantidadRow}>
                  <Text style={alimentacionStyles.cantidadLabel}>
                    {info.nombre} ({formatearKcal(kcalParcial)} kcal)
                  </Text>
                  <TextInput
                    style={[alimentacionStyles.input, alimentacionStyles.inputCantidad]}
                    keyboardType="decimal-pad"
                    placeholder="Cant."
                    placeholderTextColor={placeholderColor}
                    value={texto}
                    onChangeText={(valor) => form.cambiarCantidad(alimentoId, valor)}
                  />
                </View>
              );
            })}
          </View>
        )}

        <View style={alimentacionStyles.platoFormActionsRow}>
          <TouchableOpacity
            style={[
              alimentacionStyles.primaryBtnFlex,
              form.guardando && alimentacionStyles.btnDisabled,
            ]}
            disabled={form.guardando}
            onPress={form.guardar}
          >
            <Text style={alimentacionStyles.primaryBtnText}>
              {form.guardando
                ? 'Guardando...'
                : form.platoAEditar
                  ? 'Guardar cambios'
                  : 'Crear plato'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={alimentacionStyles.secondaryBtn}
            disabled={form.guardando}
            onPress={form.cancelar}
          >
            <Text style={alimentacionStyles.secondaryBtnText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
