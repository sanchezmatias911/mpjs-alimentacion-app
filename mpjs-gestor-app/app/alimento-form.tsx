import AlimentoForm from '@/components/AlimentoForm';
import { useAlimentacion } from '@/context/AlimentacionContext';
import { AlimentoInput } from '@/types/databaseTypes/alimentacion.types';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

export default function AlimentoFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { alimentosMap, agregarAlimento, editarAlimento } = useAlimentacion();
  const [guardando, setGuardando] = useState(false);

  const alimentoAEditar = id ? alimentosMap.get(Number(id)) ?? null : null;

  const handleGuardar = async (datos: AlimentoInput) => {
    try {
      setGuardando(true);
      if (alimentoAEditar) {
        await editarAlimento(alimentoAEditar.id, datos);
      } else {
        await agregarAlimento(datos);
      }
      router.back();
    } catch {
      Alert.alert('Error', 'No se pudo guardar el alimento. Intenta nuevamente.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        <AlimentoForm
          alimentoAEditar={alimentoAEditar}
          onGuardar={handleGuardar}
          onCancelarEdicion={() => router.back()}
          guardando={guardando}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
