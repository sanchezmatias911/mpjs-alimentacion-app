import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { AlimentoDB } from '@/types/databaseTypes/alimentacion.types';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import AlimentoItem from './AlimentoItem';

export const AlimentosSection = () => {
  const router = useRouter();
  const { alimentos, eliminarAlimento } = useAlimentacion();

  const irAAgregar = () => {
    router.push('/alimento-form');
  };

  const irAEditar = (item: AlimentoDB) => {
    router.push({ pathname: '/alimento-form', params: { id: item.id.toString() } });
  };

  return (
    <View style={{ gap: 12 }}>
      <TouchableOpacity
        style={[styles.primaryBtn, { paddingVertical: 12, alignItems: 'center' }]}
        onPress={irAAgregar}
      >
        <Text style={styles.primaryBtnText}>+ Agregar alimento</Text>
      </TouchableOpacity>

      {alimentos.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.emptyText}>
            No hay alimentos cargados todavía. ¡Tocá "Agregar alimento" para empezar!
          </Text>
        </View>
      ) : (
        <View>
          {alimentos.map((item) => (
            <AlimentoItem
              key={item.id}
              item={item}
              onEditar={irAEditar}
              onEliminar={eliminarAlimento}
            />
          ))}
        </View>
      )}
    </View>
  );
};

export default AlimentosSection;