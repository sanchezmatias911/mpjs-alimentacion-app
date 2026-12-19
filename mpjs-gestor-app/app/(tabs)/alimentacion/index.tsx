import AlimentoItem from '@/components/AlimentoItem';
import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { colors } from '@/theme/colors';
import { AlimentoDB } from '@/types/databaseTypes/alimentacion.types';
import { useRouter } from 'expo-router';
import { ActivityIndicator, Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function AlimentosScreen() {
  const router = useRouter();
  const { alimentos, eliminarAlimento, cargando } = useAlimentacion();

  const irAEditar = (item: AlimentoDB) => {
    router.push({ pathname: '/alimento-form', params: { id: item.id.toString() } });
  };

  const handleEliminar = async (id: number) => {
    try {
      await eliminarAlimento(id);
    } catch {
      Alert.alert('Error', 'No se pudo eliminar el alimento.');
    }
  };

  if (cargando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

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
            No hay alimentos cargados todavía. ¡Tocá &quot;Agregar alimento&quot; para empezar!
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <AlimentoItem
          item={item}
          onEditar={irAEditar}
          onEliminar={handleEliminar}
        />
      )}
    />
  );
}
