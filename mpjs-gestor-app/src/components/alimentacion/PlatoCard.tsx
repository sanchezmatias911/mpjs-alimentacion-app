import { CalorieBadge } from '@/components/ui';
import { alimentacionStyles } from '@/styles';
import { AlimentoDB, PlatoDB } from '@/types/databaseTypes/alimentacion.types';
import { obtenerResumenPlato } from '@/utils/nutricion';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

interface PlatoCardProps {
  plato: PlatoDB;
  alimentosMap: Map<number, AlimentoDB>;
  onEditar: (plato: PlatoDB) => void;
  onEliminar: (id: number) => void;
}

export const PlatoCard = ({
  plato,
  alimentosMap,
  onEditar,
  onEliminar,
}: PlatoCardProps) => {
  const { textoAlimentos, totalCalorias, macros, micros } = obtenerResumenPlato(
    plato,
    alimentosMap
  );

  const confirmarEliminacion = () => {
    Alert.alert('Eliminar plato', `¿Eliminar "${plato.nombre}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => onEliminar(plato.id) },
    ]);
  };

  return (
    <View style={alimentacionStyles.card}>
      <View style={alimentacionStyles.cardBodySpaced}>
        <Text style={alimentacionStyles.cardTitle}>{plato.nombre}</Text>
        <Text style={alimentacionStyles.cardSubtitle}>
          {textoAlimentos || 'Sin alimentos asignados'}
        </Text>
        <CalorieBadge calorias={totalCalorias} />
        {macros.length > 0 && (
          <Text style={alimentacionStyles.cardSubtitle}>
            Macros: {macros.map((n) => `${n.nombre} ${n.total.toFixed(1)}g`).join(', ')}
          </Text>
        )}
        {micros.length > 0 && (
          <Text style={alimentacionStyles.cardSubtitle}>
            Micros: {micros.map((n) => `${n.nombre} ${n.total.toFixed(2)}g`).join(', ')}
          </Text>
        )}
      </View>

      <View style={alimentacionStyles.cardActions}>
        <TouchableOpacity onPress={() => onEditar(plato)}>
          <Text style={alimentacionStyles.editText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={confirmarEliminacion}>
          <Text style={alimentacionStyles.deleteText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PlatoCard;
