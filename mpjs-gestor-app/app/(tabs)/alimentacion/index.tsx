import AlimentoItem from '@/components/AlimentoItem';
import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { AlimentoDB } from '@/types/databaseTypes/alimentacion.types';
import { useRouter } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function AlimentosScreen() {
  const router = useRouter();
  const { alimentos, eliminarAlimento } = useAlimentacion();

  const irAEditar = (item: AlimentoDB) => {
    router.push({ pathname: '/alimento-form', params: { id: item.id.toString() } });
  };

  return (
    <FlatList
      data={alimentos}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <TouchableOpacity
          style={[styles.primaryBtn, { paddingVertical: 12, alignItems: 'center', marginBottom: 12 }]}
          onPress={() => router.push('/alimento-form')}
        >
          <Text style={styles.primaryBtnText}>+ Agregar alimento</Text>
        </TouchableOpacity>
      }
      ListEmptyComponent={
        <View style={styles.card}>
          <Text style={styles.emptyText}>
            No hay alimentos cargados todavía. ¡Tocá "Agregar alimento" para empezar!
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <AlimentoItem
          item={item}
          onEditar={irAEditar}
          onEliminar={eliminarAlimento}
        />
      )}
    />
  );
}