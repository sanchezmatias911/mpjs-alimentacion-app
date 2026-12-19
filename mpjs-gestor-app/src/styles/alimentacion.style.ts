import { colors, radius, shadows } from '@/theme/colors';
import { StyleSheet } from 'react-native';

export const calendarTheme = {
  backgroundColor: colors.surface,
  calendarBackground: colors.surface,
  textSectionTitleColor: colors.textMuted,
  selectedDayBackgroundColor: colors.primary,
  selectedDayTextColor: colors.textInverse,
  todayTextColor: colors.calories,
  dayTextColor: colors.textPrimary,
  textDisabledColor: colors.borderStrong,
  dotColor: colors.primary,
  selectedDotColor: colors.textInverse,
  arrowColor: colors.primary,
  monthTextColor: colors.textPrimary,
  textMonthFontWeight: '700' as const,
};

export const alimentacionStyles = StyleSheet.create({
  // --- Layout y contenedores ---
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flexFill: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
  formScrollContent: {
    padding: 16,
    gap: 12,
  },
  alimentoFormScrollContent: {
    padding: 16,
  },
  alimentoFormContainer: {
    gap: 10,
    marginBottom: 18,
  },
  headerStack: {
    gap: 12,
    marginBottom: 12,
  },

  // --- Segment control ---
  segmentContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 14,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: radius.sm,
  },
  segmentActive: {
    backgroundColor: colors.surface,
    ...shadows.subtle,
  },
  segmentText: {
    color: colors.textMuted,
    fontWeight: '600',
    fontSize: 13,
  },
  segmentTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },

  // --- Inputs y formularios ---
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.textPrimary,
  },
  inputWide: {
    flex: 2,
  },
  inputCantidad: {
    flex: 0,
    width: 80,
    textAlign: 'center',
  },
  formSectionCard: {
    gap: 10,
    padding: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    ...shadows.subtle,
  },
  selectorRow: {
    flexDirection: 'row',
    gap: 8,
  },
  nutrienteInputRow: {
    flexDirection: 'row',
    gap: 6,
  },
  nutrienteGrupo: {
    gap: 4,
  },
  nutrienteItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  cantidadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cantidadLabel: {
    flex: 1,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 3,
    lineHeight: 18,
  },

  // --- Botones ---
  primaryBtn: {
    backgroundColor: colors.primary,
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: radius.md,
  },
  primaryBtnHeader: {
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radius.md,
    marginBottom: 12,
  },
  primaryBtnFlex: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radius.md,
  },
  btnDisabled: {
    opacity: 0.6,
  },
  primaryBtnText: {
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 14,
  },
  secondaryBtn: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radius.md,
  },
  secondaryBtnText: {
    color: colors.textSecondary,
    fontWeight: '600',
    fontSize: 14,
  },
  formActionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  platoFormActionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },

  // --- Etiquetas y chips ---
  subLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 8,
    fontWeight: '700',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipSelected: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: colors.primary,
    fontWeight: '700',
  },

  // --- Tarjetas ---
  card: {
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
  },
  cardBodySpaced: {
    flex: 1,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 3,
    lineHeight: 18,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  editText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  deleteText: {
    color: colors.danger,
    fontWeight: '700',
    fontSize: 13,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    marginVertical: 8,
    fontSize: 14,
    lineHeight: 20,
  },
  calendarCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadows.card,
  },
});
