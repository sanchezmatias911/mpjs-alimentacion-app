import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { AlimentoNutriente } from '@/types/databaseTypes/alimentacion.types';
import { Text, TouchableOpacity, View } from 'react-native';

interface NutrientesAsignadosListProps {
  nutrientes: AlimentoNutriente[];
  onQuitar: (nutrienteId: number) => void;
}

export const NutrientesAsignadosList = ({
  nutrientes,
  onQuitar,
}: NutrientesAsignadosListProps) => {
  if (nutrientes.length === 0) return null;

  return (
    <View style={{ gap: 4, marginTop: 4 }}>
      {nutrientes.map((n) => (
        <View
          key={n.nutrienteId}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 4,
          }}
        >
          <Text style={styles.cardSubtitle}>
            • {n.nombre}: {n.cantidad} {n.unidad}
          </Text>
          <TouchableOpacity onPress={() => onQuitar(n.nutrienteId)}>
            <Text style={styles.deleteText}>Quitar</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
};

export default NutrientesAsignadosList;