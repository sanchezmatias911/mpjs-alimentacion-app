import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { AlimentoDB, AlimentoInput } from '@/types/databaseTypes/alimentacion.types';
import { useState } from 'react';
import { Text, View } from 'react-native';
import AlimentoForm from './AlimentoForm';
import AlimentoItem from './AlimentoItem';

export const AlimentosSection = () => {
  const { alimentos, agregarAlimento, editarAlimento, eliminarAlimento } = useAlimentacion();
  const [alimentoAEditar, setAlimentoAEditar] = useState<AlimentoDB | null>(null);

  const handleGuardar = (datos: AlimentoInput) => {
    if (alimentoAEditar) {
      editarAlimento(alimentoAEditar.id, datos);
      setAlimentoAEditar(null);
    } else {
      agregarAlimento(datos);
    }
  };

  return (
    <View>
      <AlimentoForm
        alimentoAEditar={alimentoAEditar}
        onGuardar={handleGuardar}
        onCancelarEdicion={() => setAlimentoAEditar(null)}
      />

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
                onEditar={setAlimentoAEditar}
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