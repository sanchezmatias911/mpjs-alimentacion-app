export const colors = {
  // Superficies y fondos (Dark Navy moderno)
  background: '#0B1020',
  surface: '#141B31',
  surfaceElevated: '#1B2440',
  surfaceMuted: '#0F1526',
  heroBackground: '#1F1B52',
  heroSurface: 'rgba(255, 255, 255, 0.08)',
  heroBorder: 'rgba(124, 107, 255, 0.42)',
  heroDivider: 'rgba(255, 255, 255, 0.12)',

  // Textos
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#8B98B8',
  textInverse: '#FFFFFF',
  textInverseMuted: 'rgba(241, 245, 249, 0.74)',

  // Bordes
  border: '#243050',
  borderStrong: '#33416B',

  // Acentos de marca
  primary: '#7C6BFF',
  primaryPressed: '#6A56F5',
  primarySoft: 'rgba(124, 107, 255, 0.18)',

  // Semánticos
  calories: '#FB923C',
  caloriesSoft: 'rgba(251, 146, 60, 0.16)',

  success: '#10B981',
  successText: '#34D399',
  successSoft: 'rgba(16, 185, 129, 0.16)',

  info: '#38BDF8',
  infoSoft: 'rgba(56, 189, 248, 0.16)',

  danger: '#F87171',
  dangerSoft: 'rgba(248, 113, 113, 0.14)',
  dangerBorder: 'rgba(248, 113, 113, 0.36)',
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 3,
  },
  hero: {
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.28,
    shadowRadius: 20,
    elevation: 8,
  },
  subtle: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
} as const;
