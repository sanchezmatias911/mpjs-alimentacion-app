import type { ModuleAccentTone } from '@/styles';
import { Href } from 'expo-router';

export interface ModuloHome {
  id: string;
  icon: string;
  title: string;
  description: string;
  accentTone: ModuleAccentTone;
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
    accentTone: 'success',
    route: '/(tabs)/comer',
  },
  {
    id: 'alimentacion',
    icon: '🥗',
    title: 'Alimentación',
    description: 'Administra alimentos, arma platos y revisa el historial.',
    accentTone: 'primary',
    route: '/(tabs)/alimentacion',
  },
];
