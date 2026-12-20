import { alimentacionStyles, placeholderColor } from '@/styles';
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
    <View style={alimentacionStyles.nutrienteGrupo}>
      <Text style={alimentacionStyles.subLabel}>{titulo}</Text>
      {items.map((n) => (
        <View key={n.nutrienteId} style={alimentacionStyles.nutrienteItemRow}>
          <Text style={alimentacionStyles.cardSubtitle}>
            • {n.nombre}: {n.gramos} g
          </Text>
          <TouchableOpacity onPress={() => onQuitar(n.nutrienteId)}>
            <Text style={alimentacionStyles.deleteText}>Quitar</Text>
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
    <View style={alimentacionStyles.formSectionCard}>
      <Text style={alimentacionStyles.subLabel}>Agregar Macro / Micronutriente</Text>

      <View style={alimentacionStyles.selectorRow}>
        <TouchableOpacity
          style={[alimentacionStyles.chip, tipo === 'macro' && alimentacionStyles.chipSelected]}
          onPress={() => onChangeTipo('macro')}
        >
          <Text
            style={[
              alimentacionStyles.chipText,
              tipo === 'macro' && alimentacionStyles.chipTextSelected,
            ]}
          >
            Macronutriente
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[alimentacionStyles.chip, tipo === 'micro' && alimentacionStyles.chipSelected]}
          onPress={() => onChangeTipo('micro')}
        >
          <Text
            style={[
              alimentacionStyles.chipText,
              tipo === 'micro' && alimentacionStyles.chipTextSelected,
            ]}
          >
            Micronutriente
          </Text>
        </TouchableOpacity>
      </View>

      <View style={alimentacionStyles.nutrienteInputRow}>
        <TextInput
          style={[alimentacionStyles.input, alimentacionStyles.inputWide]}
          placeholder={tipo === 'macro' ? 'Ej: Proteína' : 'Ej: Potasio'}
          placeholderTextColor={placeholderColor}
          value={nutrienteNombre}
          onChangeText={onChangeNombre}
        />
        <TextInput
          style={alimentacionStyles.input}
          placeholder="Gramos"
          placeholderTextColor={placeholderColor}
          keyboardType="decimal-pad"
          value={nutrienteGramos}
          onChangeText={onChangeGramos}
        />
        <TouchableOpacity
          style={[alimentacionStyles.primaryBtn, agregando && alimentacionStyles.btnDisabled]}
          disabled={agregando}
          onPress={onAgregar}
        >
          <Text style={alimentacionStyles.primaryBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      {macros.length === 0 && micros.length === 0 && (
        <Text style={alimentacionStyles.emptyText}>Aún no agregaste nutrientes.</Text>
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
