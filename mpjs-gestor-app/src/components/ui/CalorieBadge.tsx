import { colors, radius } from '@/theme/colors';
import { formatearKcal } from '@/utils/nutricion';
import { StyleSheet, Text, View } from 'react-native';

interface CalorieBadgeProps {
  calorias: number;
  suffix?: string;
}

export const CalorieBadge = ({ calorias, suffix }: CalorieBadgeProps) => (
  <View style={badgeStyles.container}>
    <Text style={badgeStyles.text}>
      🔥 {formatearKcal(calorias)} kcal{suffix ? ` • ${suffix}` : ''}
    </Text>
  </View>
);

const badgeStyles = StyleSheet.create({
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

export default CalorieBadge;
