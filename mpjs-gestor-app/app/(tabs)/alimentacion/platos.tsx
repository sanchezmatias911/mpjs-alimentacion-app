import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { PlatoDB } from '@/types/databaseTypes/alimentacion.types';
import { useRouter } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function PlatosScreen() {
  const router = useRouter();
  const { alimentos, platos, eliminarPlato } = useAlimentacion();

  const irACrear = () => {
    router.push('/plato-form');
  };

  const irAEditar = (plato: PlatoDB) => {
    router.push({ pathname: '/plato-form', params: { id: plato.id.toString() } });
  };

  const renderPlato = ({ item: plato }: { item: PlatoDB }) => {
    const detalleAlimentos = plato.alimentos
      .map((item) => {
        const alimento = alimentos.find((a) => a.id === item.alimentoId);
        return alimento ? { alimento, cantidad: item.cantidad } : null;
      })
      .filter((x) => x !== null);

    const textoAlimentos = detalleAlimentos
      .map((x) => `${x.cantidad}x ${x.alimento.nombre}`)
      .join(', ');

    const totalCalorias = detalleAlimentos.reduce(
      (sum, x) => sum + (x.alimento.calorias ?? 0) * x.cantidad,
      0
    );

    const resumen = new Map<number, { nombre: string; tipo: 'macro' | 'micro'; total: number }>();
    for (const { alimento, cantidad } of detalleAlimentos) {
      for (const n of alimento.nutrientes ?? []) {
        const aporte = n.gramos * cantidad;
        const actual = resumen.get(n.nutrienteId);
        if (actual) actual.total += aporte;
        else resumen.set(n.nutrienteId, { nombre: n.nombre, tipo: n.tipo, total: aporte });
      }
    }

    const lista = Array.from(resumen.values());
    const macros = lista.filter((n) => n.tipo === 'macro');
    const micros = lista.filter((n) => n.tipo === 'micro');

    return (
      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>{plato.nombre}</Text>
          <Text style={styles.cardSubtitle}>
            {textoAlimentos || 'Sin alimentos asignados'}
          </Text>
          <Text style={styles.cardSubtitle}>🔥 Total: {totalCalorias} kcal</Text>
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
          <TouchableOpacity onPress={() => eliminarPlato(plato.id)}>
            <Text style={styles.deleteText}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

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
            Aún no creaste platos. ¡Tocá "Crear plato" para armar el primero!
          </Text>
        </View>
      }
    />
  );
}