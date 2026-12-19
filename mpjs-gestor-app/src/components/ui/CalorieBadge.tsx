import { calorieBadgeStyles } from '@/styles';
import { formatearKcal } from '@/utils/nutricion';
import { Text, View } from 'react-native';

interface CalorieBadgeProps {
  calorias: number;
  suffix?: string;
}

export const CalorieBadge = ({ calorias, suffix }: CalorieBadgeProps) => (
  <View style={calorieBadgeStyles.container}>
    <Text style={calorieBadgeStyles.text}>
      🔥 {formatearKcal(calorias)} kcal{suffix ? ` • ${suffix}` : ''}
    </Text>
  </View>
);

export default CalorieBadge;
