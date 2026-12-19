import { colors } from '@/theme/colors';
import { Href } from 'expo-router';

export interface ModuloHome {
  id: string;
  icon: string;
  title: string;
  description: string;
  accentBg: string;
  route: Href;
}

/**
 * Registro declarativo de secciones visibles en Inicio.
 * Agrega aquí nuevos módulos a futuro (ej. Agua, Rutinas, Gastos, Hábitos).
 */
export const MODULOS_HOME: ModuloHome[] = [
  {
    id: 'comer',
    icon: '🍽️',
    title: 'Comer platos',
    description: 'Registra lo que comiste y suma calorías al día.',
    accentBg: colors.successSoft,
    route: '/(tabs)/comer',
  },
  {
    id: 'alimentacion',
    icon: '🥗',
    title: 'Alimentación',
    description: 'Administra alimentos, arma platos y revisa el historial.',
    accentBg: colors.primarySoft,
    route: '/(tabs)/alimentacion',
  },
];
