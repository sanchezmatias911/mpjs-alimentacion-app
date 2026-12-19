import { LoadingView, PlatoCard } from '@/components';
import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { PlatoDB } from '@/types/databaseTypes/alimentacion.types';
import { useRouter } from 'expo-router';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function PlatosScreen() {
  const router = useRouter();
  const { alimentosMap, platos, eliminarPlato, cargando } = useAlimentacion();

  const irAEditar = (plato: PlatoDB) => {
    router.push({ pathname: '/plato-form', params: { id: plato.id.toString() } });
  };

  const handleEliminar = async (id: number) => {
    try {
      await eliminarPlato(id);
    } catch {
      Alert.alert('Error', 'No se pudo eliminar el plato.');
    }
  };

  if (cargando) return <LoadingView />;

  return (
    <FlatList
      data={platos}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.content}
      renderItem={({ item }) => (
        <PlatoCard
          plato={item}
          alimentosMap={alimentosMap}
          onEditar={irAEditar}
          onEliminar={handleEliminar}
        />
      )}
      ListHeaderComponent={
        <TouchableOpacity
          style={[styles.primaryBtn, { paddingVertical: 12, alignItems: 'center', marginBottom: 12 }]}
          onPress={() => router.push('/plato-form')}
        >
          <Text style={styles.primaryBtnText}>+ Crear plato</Text>
        </TouchableOpacity>
      }
      ListEmptyComponent={
        <View style={styles.card}>
          <Text style={styles.emptyText}>
            Aún no creaste platos. ¡Tocá &quot;Crear plato&quot; para armar el primero!
          </Text>
        </View>
      }
    />
  );
}
