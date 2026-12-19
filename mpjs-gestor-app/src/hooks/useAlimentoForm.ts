import { useAlimentacion } from '@/context/AlimentacionContext';
import {
  AlimentoDB,
  AlimentoInput,
  AlimentoNutriente,
  TipoNutriente,
} from '@/types/databaseTypes/alimentacion.types';
import { parseNumeroDecimal } from '@/utils/fecha';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

interface UseAlimentoFormOptions {
  alimentoAEditar: AlimentoDB | null;
  onGuardar: (datos: AlimentoInput) => Promise<void> | void;
  guardando: boolean;
}

export function useAlimentoForm({
  alimentoAEditar,
  onGuardar,
  guardando,
}: UseAlimentoFormOptions) {
  const { agregarNutriente } = useAlimentacion();

  const [nombre, setNombre] = useState('');
  const [calorias, setCalorias] = useState('');
  const [nutrientes, setNutrientes] = useState<AlimentoNutriente[]>([]);

  const [tipo, setTipo] = useState<TipoNutriente>('macro');
  const [nutrienteNombre, setNutrienteNombre] = useState('');
  const [nutrienteGramos, setNutrienteGramos] = useState('');
  const [agregandoNutriente, setAgregandoNutriente] = useState(false);

  const limpiarCampos = () => {
    setNombre('');
    setCalorias('');
    setNutrientes([]);
    setNutrienteNombre('');
    setNutrienteGramos('');
  };

  useEffect(() => {
    if (alimentoAEditar) {
      setNombre(alimentoAEditar.nombre);
      setCalorias(alimentoAEditar.calorias.toString());
      setNutrientes(alimentoAEditar.nutrientes ?? []);
    } else {
      limpiarCampos();
    }
  }, [alimentoAEditar]);

  const handleAgregarNutriente = async () => {
    if (agregandoNutriente) return;
    const nLimpio = nutrienteNombre.trim();
    const gramos = parseNumeroDecimal(nutrienteGramos);

    if (!nLimpio) {
      Alert.alert('Falta el nombre', 'Ingresa el nombre del nutriente.');
      return;
    }
    if (Number.isNaN(gramos) || gramos <= 0) {
      Alert.alert('Cantidad inválida', 'Ingresa un número de gramos mayor a 0.');
      return;
    }

    try {
      setAgregandoNutriente(true);
      const nutrienteGuardado = await agregarNutriente(nLimpio, tipo);

      setNutrientes((prev) => {
        const nuevo: AlimentoNutriente = {
          nutrienteId: nutrienteGuardado.id,
          nombre: nutrienteGuardado.nombre,
          tipo: nutrienteGuardado.tipo,
          gramos,
        };
        const existe = prev.some((item) => item.nutrienteId === nutrienteGuardado.id);
        if (existe) {
          return prev.map((item) =>
            item.nutrienteId === nutrienteGuardado.id ? nuevo : item
          );
        }
        return [...prev, nuevo];
      });

      setNutrienteNombre('');
      setNutrienteGramos('');
    } catch {
      Alert.alert('Error', 'No se pudo agregar el nutriente.');
    } finally {
      setAgregandoNutriente(false);
    }
  };

  const quitarNutriente = (nutrienteId: number) => {
    setNutrientes((prev) => prev.filter((item) => item.nutrienteId !== nutrienteId));
  };

  const handleGuardar = async () => {
    if (guardando) return;
    if (!nombre.trim()) {
      Alert.alert('Falta el nombre', 'Ingresa el nombre del alimento.');
      return;
    }

    const kcalParsed = calorias.trim() ? parseNumeroDecimal(calorias) : 0;
    if (Number.isNaN(kcalParsed) || kcalParsed < 0) {
      Alert.alert('Calorías inválidas', 'Ingresa un valor numérico válido (0 o mayor).');
      return;
    }

    await onGuardar({
      nombre: nombre.trim(),
      calorias: kcalParsed,
      nutrientes,
    });
  };

  return {
    nombre,
    setNombre,
    calorias,
    setCalorias,
    nutrientes,
    tipo,
    setTipo,
    nutrienteNombre,
    setNutrienteNombre,
    nutrienteGramos,
    setNutrienteGramos,
    agregandoNutriente,
    handleAgregarNutriente,
    quitarNutriente,
    handleGuardar,
    limpiarCampos,
  };
}
