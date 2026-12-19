import { styles } from '@/styles/alimentacion.style/alimentacion.style';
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
  <View style={styles.card}>
    <View style={{ flex: 1 }}>
      <Text style={styles.cardTitle}>{item.nombre}</Text>
      <Text style={styles.cardSubtitle}>🔥 {item.calorias} kcal</Text>

      {item.nutrientes && item.nutrientes.length > 0 && (
        <Text style={styles.cardSubtitle}>
          Nutrientes: {item.nutrientes.map((n) => n.nombre).join(', ')}
        </Text>
      )}
    </View>

    <View style={styles.cardActions}>
      <TouchableOpacity onPress={() => onEditar(item)}>
        <Text style={styles.editText}>Editar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={confirmarEliminacion}>
        <Text style={styles.deleteText}>Eliminar</Text>
      </TouchableOpacity>
    </View>
  </View>
);
};

export default AlimentoItem;