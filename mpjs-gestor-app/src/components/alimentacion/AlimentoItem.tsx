import { CalorieBadge } from '@/components/ui';
import { alimentacionStyles } from '@/styles';
import { AlimentoDB } from '@/types/databaseTypes/alimentacion.types';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

interface AlimentoItemProps {
  item: AlimentoDB;
  onEditar: (item: AlimentoDB) => void;
  onEliminar: (id: number) => void;
}

export const AlimentoItem = ({ item, onEditar, onEliminar }: AlimentoItemProps) => {
  const confirmarEliminacion = () => {
    Alert.alert('Eliminar', `¿Eliminar "${item.nombre}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => onEliminar(item.id) },
    ]);
  };

  return (
    <View style={alimentacionStyles.card}>
      <View style={alimentacionStyles.cardBodySpaced}>
        <Text style={alimentacionStyles.cardTitle}>{item.nombre}</Text>
        <CalorieBadge calorias={item.calorias} />
      </View>

      <View style={alimentacionStyles.cardActions}>
        <TouchableOpacity onPress={() => onEditar(item)}>
          <Text style={alimentacionStyles.editText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={confirmarEliminacion}>
          <Text style={alimentacionStyles.deleteText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AlimentoItem;
