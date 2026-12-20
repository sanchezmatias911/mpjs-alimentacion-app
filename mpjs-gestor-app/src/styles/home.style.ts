import { colors, radius, shadows } from '@/theme/colors';
import { StyleSheet } from 'react-native';

export type ModuleAccentTone = 'success' | 'primary' | 'calories' | 'info';

export const homeStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },

  // --- Header ---
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 4,
    textTransform: 'capitalize',
  },
  subtitlePlain: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 4,
  },

  // --- Hero Card ---
  heroCard: {
    width: '100%',
    backgroundColor: colors.heroBackground,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.heroBorder,
    padding: 22,
    marginBottom: 24,
    ...shadows.hero,
  },
  heroLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  heroLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textInverseMuted,
    letterSpacing: 0.2,
  },
  heroBadge: {
    backgroundColor: 'rgba(234, 88, 12, 0.2)',
    borderColor: 'rgba(251, 146, 60, 0.35)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  heroBadgeText: {
    color: '#FDBA74',
    fontSize: 12,
    fontWeight: '700',
  },
  heroValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 18,
  },
  heroValue: {
    fontSize: 44,
    fontWeight: '800',
    color: colors.textInverse,
    letterSpacing: -1,
  },
  heroUnit: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textInverseMuted,
  },
  heroDivider: {
    height: 1,
    backgroundColor: colors.heroDivider,
    marginBottom: 14,
  },
  heroMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  heroMetaItem: {
    backgroundColor: colors.heroSurface,
    borderRadius: radius.md,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flex: 1,
  },
  heroMetaLabel: {
    fontSize: 12,
    color: colors.textInverseMuted,
    marginBottom: 2,
  },
  heroMetaValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textInverse,
  },

  // --- Sección de módulos ---
  modulesSection: {
    width: '100%',
    gap: 12,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  modulesGrid: {
    gap: 12,
  },
  moduleCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  moduleIconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moduleIconSuccess: {
    backgroundColor: colors.successSoft,
  },
  moduleIconPrimary: {
    backgroundColor: colors.primarySoft,
  },
  moduleIconCalories: {
    backgroundColor: colors.caloriesSoft,
  },
  moduleIconInfo: {
    backgroundColor: colors.infoSoft,
  },
  moduleIconText: {
    fontSize: 22,
  },
  moduleBody: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  moduleDescription: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  moduleChevron: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textMuted,
  },
  futureModuleSlot: {
    width: '100%',
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
    backgroundColor: colors.surfaceMuted,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  futureModuleText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
  },

  // --- Pantalla Comer ---
  card: {
    width: '100%',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: radius.lg,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  cardBody: {
    flex: 1,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  eatButton: {
    backgroundColor: colors.success,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: radius.md,
  },
  eatButtonDisabled: {
    opacity: 0.6,
  },
  eatButtonText: {
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 14,
  },
  emptyCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
});

export const moduleIconToneStyles = {
  success: homeStyles.moduleIconSuccess,
  primary: homeStyles.moduleIconPrimary,
  calories: homeStyles.moduleIconCalories,
  info: homeStyles.moduleIconInfo,
} as const;
