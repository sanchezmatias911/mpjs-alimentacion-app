import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { AlimentoDB } from '@/types/databaseTypes/alimentacion.types';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import AlimentoItem from './AlimentoItem';

export const AlimentosSection = () => {
  const { alimentos, agregarAlimento, editarAlimento, eliminarAlimento } = useAlimentacion();

  const [nombreAlimento, setNombreAlimento] = useState('');
  const [editandoAlimentoId, setEditandoAlimentoId] = useState<number | null>(null);

  const guardarAlimento = () => {
    if (!nombreAlimento.trim()) return;
    if (editandoAlimentoId !== null) {
      editarAlimento(editandoAlimentoId, nombreAlimento.trim());
      setEditandoAlimentoId(null);
    } else {
      agregarAlimento(nombreAlimento.trim());
    }
    setNombreAlimento('');
  };

  const iniciarEdicion = (item: AlimentoDB) => {
    setEditandoAlimentoId(item.id);
    setNombreAlimento(item.nombre);
  };

  return (
    <View>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Nuevo alimento..."
          value={nombreAlimento}
          onChangeText={setNombreAlimento}
        />
        <TouchableOpacity style={styles.primaryBtn} onPress={guardarAlimento}>
          <Text style={styles.primaryBtnText}>
            {editandoAlimentoId !== null ? 'Guardar' : 'Agregar'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* CAJA CONDICIONAL: Vacío vs Con alimentos */}
      <View>
        {alimentos.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.emptyText}>
              No hay cajas de alimentos cargadas todavía. ¡Agrega tu primer alimento arriba!
            </Text>
          </View>
        ) : (
          <View>
            {alimentos.map((item) => (
              <AlimentoItem
                key={item.id}
                item={item}
                onEditar={iniciarEdicion}
                onEliminar={eliminarAlimento}
              />
            ))}
          </View>
        )}
      </View>
    </View>
  );
};

export default AlimentosSection;