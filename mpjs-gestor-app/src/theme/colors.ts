export const colors = {
  // Superficies y fondos
  background: '#F4F6FA',
  surface: '#FFFFFF',
  surfaceMuted: '#EEF1F6',
  heroBackground: '#181B2C',
  heroSurface: 'rgba(255, 255, 255, 0.08)',
  heroBorder: 'rgba(255, 255, 255, 0.12)',

  // Textos
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#6B7280',
  textInverse: '#FFFFFF',
  textInverseMuted: 'rgba(255, 255, 255, 0.72)',

  // Bordes
  border: '#E5E7EB',
  borderStrong: '#D1D5DB',

  // Acentos de marca
  primary: '#5B50F6',
  primaryPressed: '#4A3FE0',
  primarySoft: '#EFEFFE',

  // Semánticos
  calories: '#EA580C',
  caloriesSoft: '#FFF4ED',

  success: '#059669',
  successSoft: '#ECFDF5',

  info: '#0284C7',
  infoSoft: '#F0F9FF',

  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  dangerBorder: '#FECACA',

  neutralBtn: '#64748B',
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
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  hero: {
    shadowColor: '#181B2C',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 6,
  },
  subtle: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
} as const;
