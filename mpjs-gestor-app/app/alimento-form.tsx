import AlimentoForm from '@/components/AlimentoForm';
import { useAlimentacion } from '@/context/AlimentacionContext';
import { AlimentoInput } from '@/types/databaseTypes/alimentacion.types';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView } from 'react-native';

export default function AlimentoFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { alimentos, agregarAlimento, editarAlimento } = useAlimentacion();

  const alimentoAEditar = id
    ? alimentos.find((a) => a.id === Number(id)) ?? null
    : null;

  const handleGuardar = async (datos: AlimentoInput) => {
    if (alimentoAEditar) {
      await editarAlimento(alimentoAEditar.id, datos);
    } else {
      await agregarAlimento(datos);
    }
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AlimentoForm
        alimentoAEditar={alimentoAEditar}
        onGuardar={handleGuardar}
        onCancelarEdicion={() => router.back()}
      />
    </ScrollView>
  );
}