import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { colors } from '@/theme/colors';
import { AlimentoNutriente, TipoNutriente } from '@/types/databaseTypes/alimentacion.types';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface NutrientesEditorProps {
  nutrientes: AlimentoNutriente[];
  tipo: TipoNutriente;
  onChangeTipo: (tipo: TipoNutriente) => void;
  nutrienteNombre: string;
  onChangeNombre: (valor: string) => void;
  nutrienteGramos: string;
  onChangeGramos: (valor: string) => void;
  agregando: boolean;
  onAgregar: () => void;
  onQuitar: (nutrienteId: number) => void;
}

const NutrienteGrupo = ({
  titulo,
  items,
  onQuitar,
}: {
  titulo: string;
  items: AlimentoNutriente[];
  onQuitar: (id: number) => void;
}) => {
  if (items.length === 0) return null;
  return (
    <View style={{ gap: 4 }}>
      <Text style={styles.subLabel}>{titulo}</Text>
      {items.map((n) => (
        <View
          key={n.nutrienteId}
          style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 2 }}
        >
          <Text style={styles.cardSubtitle}>
            • {n.nombre}: {n.gramos} g
          </Text>
          <TouchableOpacity onPress={() => onQuitar(n.nutrienteId)}>
            <Text style={styles.deleteText}>Quitar</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
};

export const NutrientesEditor = ({
  nutrientes,
  tipo,
  onChangeTipo,
  nutrienteNombre,
  onChangeNombre,
  nutrienteGramos,
  onChangeGramos,
  agregando,
  onAgregar,
  onQuitar,
}: NutrientesEditorProps) => {
  const macros = nutrientes.filter((n) => n.tipo === 'macro');
  const micros = nutrientes.filter((n) => n.tipo === 'micro');

  return (
    <View style={styles.formSectionCard}>
      <Text style={styles.subLabel}>Agregar Macro / Micronutriente</Text>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TouchableOpacity
          style={[styles.chip, tipo === 'macro' && styles.chipSelected]}
          onPress={() => onChangeTipo('macro')}
        >
          <Text style={[styles.chipText, tipo === 'macro' && styles.chipTextSelected]}>
            Macronutriente
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.chip, tipo === 'micro' && styles.chipSelected]}
          onPress={() => onChangeTipo('micro')}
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
          onChangeText={onChangeNombre}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Gramos"
          placeholderTextColor={colors.textMuted}
          keyboardType="decimal-pad"
          value={nutrienteGramos}
          onChangeText={onChangeGramos}
        />
        <TouchableOpacity
          style={[styles.primaryBtn, agregando && { opacity: 0.6 }]}
          disabled={agregando}
          onPress={onAgregar}
        >
          <Text style={styles.primaryBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      {macros.length === 0 && micros.length === 0 && (
        <Text style={styles.emptyText}>Aún no agregaste nutrientes.</Text>
      )}

      <NutrienteGrupo
        titulo="Macronutrientes agregados:"
        items={macros}
        onQuitar={onQuitar}
      />
      <NutrienteGrupo
        titulo="Micronutrientes agregados:"
        items={micros}
        onQuitar={onQuitar}
      />
    </View>
  );
};

export default NutrientesEditor;
