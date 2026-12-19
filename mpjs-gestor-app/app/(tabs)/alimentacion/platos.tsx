import { LoadingView, PlatoCard } from '@/components';
import { useAlimentacion } from '@/context/AlimentacionContext';
import { alimentacionStyles } from '@/styles';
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
      contentContainerStyle={alimentacionStyles.content}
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
          style={alimentacionStyles.primaryBtnHeader}
          onPress={() => router.push('/plato-form')}
        >
          <Text style={alimentacionStyles.primaryBtnText}>+ Crear plato</Text>
        </TouchableOpacity>
      }
      ListEmptyComponent={
        <View style={alimentacionStyles.card}>
          <Text style={alimentacionStyles.emptyText}>
            Aún no creaste platos. ¡Tocá &quot;Crear plato&quot; para armar el primero!
          </Text>
        </View>
      }
    />
  );
}
