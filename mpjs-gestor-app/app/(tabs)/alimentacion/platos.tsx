import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { colors } from '@/theme/colors';
import { PlatoDB } from '@/types/databaseTypes/alimentacion.types';
import { formatearKcal, obtenerResumenPlato } from '@/utils/nutricion';
import { useRouter } from 'expo-router';
import { ActivityIndicator, Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function PlatosScreen() {
  const router = useRouter();
  const { alimentosMap, platos, eliminarPlato, cargando } = useAlimentacion();

  const irACrear = () => {
    router.push('/plato-form');
  };

  const irAEditar = (plato: PlatoDB) => {
    router.push({ pathname: '/plato-form', params: { id: plato.id.toString() } });
  };

  const confirmarEliminacion = (plato: PlatoDB) => {
    Alert.alert('Eliminar plato', `¿Eliminar "${plato.nombre}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          try {
            await eliminarPlato(plato.id);
          } catch {
            Alert.alert('Error', 'No se pudo eliminar el plato.');
          }
        },
      },
    ]);
  };

  const renderPlato = ({ item: plato }: { item: PlatoDB }) => {
    const { textoAlimentos, totalCalorias, macros, micros } = obtenerResumenPlato(
      plato,
      alimentosMap
    );

    return (
      <View style={styles.card}>
        <View style={{ flex: 1, marginRight: 12 }}>
          <Text style={styles.cardTitle}>{plato.nombre}</Text>
          <Text style={styles.cardSubtitle}>
            {textoAlimentos || 'Sin alimentos asignados'}
          </Text>
          <View style={styles.calorieBadge}>
            <Text style={styles.calorieBadgeText}>
              🔥 {formatearKcal(totalCalorias)} kcal
            </Text>
          </View>
          {macros.length > 0 && (
            <Text style={styles.cardSubtitle}>
              Macros: {macros.map((n) => `${n.nombre} ${n.total.toFixed(1)}g`).join(', ')}
            </Text>
          )}
          {micros.length > 0 && (
            <Text style={styles.cardSubtitle}>
              Micros: {micros.map((n) => `${n.nombre} ${n.total.toFixed(2)}g`).join(', ')}
            </Text>
          )}
        </View>
        <View style={styles.cardActions}>
          <TouchableOpacity onPress={() => irAEditar(plato)}>
            <Text style={styles.editText}>Editar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => confirmarEliminacion(plato)}>
            <Text style={styles.deleteText}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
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
      data={platos}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.content}
      renderItem={renderPlato}
      ListHeaderComponent={
        <TouchableOpacity
          style={[
            styles.primaryBtn,
            { paddingVertical: 12, alignItems: 'center', marginBottom: 12 },
          ]}
          onPress={irACrear}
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
