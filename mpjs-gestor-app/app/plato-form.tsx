import { usePlatoForm } from '@/hooks';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { colors } from '@/theme/colors';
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
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ padding: 16, gap: 12 }}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          style={styles.input}
          placeholder="Nombre del plato..."
          placeholderTextColor={colors.textMuted}
          value={form.nombrePlato}
          onChangeText={form.setNombrePlato}
        />

        <Text style={styles.subLabel}>Selecciona los alimentos del plato:</Text>
        <View style={styles.chipsContainer}>
          {form.alimentos.length === 0 ? (
            <Text style={styles.emptyText}>
              Primero agrega alimentos en la sección Alimentos.
            </Text>
          ) : (
            form.alimentos.map((a) => {
              const selected = form.seleccionIds.includes(a.id);
              return (
                <TouchableOpacity
                  key={a.id}
                  style={[styles.chip, selected && styles.chipSelected]}
                  onPress={() => form.toggleAlimento(a.id)}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                    {a.nombre} ({formatearKcal(a.calorias)} kcal)
                  </Text>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {form.seleccionIds.length > 0 && (
          <View style={styles.formSectionCard}>
            <Text style={styles.subLabel}>Cantidades:</Text>
            {form.seleccionIds.map((alimentoId) => {
              const info = form.alimentosMap.get(alimentoId);
              if (!info) return null;
              const texto = form.cantidadesTexto[alimentoId] ?? '1';
              const parsed = parseNumeroDecimal(texto);
              const kcalParcial =
                Number.isNaN(parsed) || parsed < 0 ? 0 : info.calorias * parsed;

              return (
                <View
                  key={alimentoId}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
                >
                  <Text style={[styles.cardSubtitle, { flex: 1 }]}>
                    {info.nombre} ({formatearKcal(kcalParcial)} kcal)
                  </Text>
                  <TextInput
                    style={[styles.input, { flex: 0, width: 80, textAlign: 'center' }]}
                    keyboardType="decimal-pad"
                    placeholder="Cant."
                    placeholderTextColor={colors.textMuted}
                    value={texto}
                    onChangeText={(valor) => form.cambiarCantidad(alimentoId, valor)}
                  />
                </View>
              );
            })}
          </View>
        )}

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <TouchableOpacity
            style={[
              styles.primaryBtn,
              { flex: 1, paddingVertical: 12, alignItems: 'center' },
              form.guardando && { opacity: 0.6 },
            ]}
            disabled={form.guardando}
            onPress={form.guardar}
          >
            <Text style={styles.primaryBtnText}>
              {form.guardando
                ? 'Guardando...'
                : form.platoAEditar
                  ? 'Guardar cambios'
                  : 'Crear plato'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryBtn, { paddingVertical: 12 }]}
            disabled={form.guardando}
            onPress={form.cancelar}
          >
            <Text style={styles.secondaryBtnText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
