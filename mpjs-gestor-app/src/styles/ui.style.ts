import { colors, radius } from '@/theme/colors';
import { StyleSheet } from 'react-native';

export const placeholderColor = colors.textMuted;

export const calorieBadgeStyles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    backgroundColor: colors.caloriesSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    marginTop: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.calories,
  },
});

export const errorBannerStyles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.dangerSoft,
    borderColor: colors.dangerBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: 12,
    marginBottom: 12,
  },
  text: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '500',
  },
});

export const loadingStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});

export const formScrollStyles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentBase: {
    flexGrow: 1,
    padding: 16,
    gap: 12,
  },
});

export function getFormScrollPaddingStyle(paddingBottom: number) {
  return { paddingBottom };
}
