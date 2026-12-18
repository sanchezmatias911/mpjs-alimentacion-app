import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export const PlatosSection = () => {
  const { alimentos, platos, agregarPlato, editarPlato, eliminarPlato } = useAlimentacion();

  const [nombrePlato, setNombrePlato] = useState('');
  const [alimentosSeleccionados, setAlimentosSeleccionados] = useState<number[]>([]);
  const [editandoPlatoId, setEditandoPlatoId] = useState<number | null>(null);

  const toggleAlimentoEnPlato = (id: number) => {
    setAlimentosSeleccionados((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const guardarPlato = () => {
    if (!nombrePlato.trim()) return;
    if (editandoPlatoId !== null) {
      editarPlato(editandoPlatoId, nombrePlato.trim(), alimentosSeleccionados);
      setEditandoPlatoId(null);
    } else {
      agregarPlato(nombrePlato.trim(), alimentosSeleccionados);
    }
    setNombrePlato('');
    setAlimentosSeleccionados([]);
  };

  return (
    <View>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Nombre del plato..."
          value={nombrePlato}
          onChangeText={setNombrePlato}
        />
        <TouchableOpacity style={styles.primaryBtn} onPress={guardarPlato}>
          <Text style={styles.primaryBtnText}>
            {editandoPlatoId !== null ? 'Guardar' : 'Crear'}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subLabel}>Selecciona los alimentos del plato:</Text>
      <View style={styles.chipsContainer}>
        {alimentos.length === 0 ? (
          <Text style={styles.emptyText}>Primero agrega alimentos en la sección 1.</Text>
        ) : (
          alimentos.map((a) => {
            const selected = alimentosSeleccionados.includes(a.id);
            return (
              <TouchableOpacity
                key={a.id}
                style={[styles.chip, selected && styles.chipSelected]}
                onPress={() => toggleAlimentoEnPlato(a.id)}
              >
                <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                  {a.nombre}
                </Text>
              </TouchableOpacity>
            );
          })
        )}
      </View>

      {platos.length === 0 ? (
        <Text style={styles.emptyText}>Aún no creaste platos.</Text>
      ) : (
        platos.map((plato) => {
          const nombresAlimentos = plato.alimentosIds
            .map((id) => alimentos.find((a) => a.id === id)?.nombre)
            .filter(Boolean)
            .join(', ');

          return (
            <View key={plato.id} style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{plato.nombre}</Text>
                <Text style={styles.cardSubtitle}>
                  {nombresAlimentos || 'Sin alimentos asignados'}
                </Text>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity
                  onPress={() => {
                    setEditandoPlatoId(plato.id);
                    setNombrePlato(plato.nombre);
                    setAlimentosSeleccionados(plato.alimentosIds);
                  }}
                >
                  <Text style={styles.editText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => eliminarPlato(plato.id)}>
                  <Text style={styles.deleteText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })
      )}
    </View>
  );
};

export default PlatosSection;