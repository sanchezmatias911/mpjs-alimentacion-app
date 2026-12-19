import { homeStyles } from '@/styles';
import { formatearKcal } from '@/utils/nutricion';
import { Text, View } from 'react-native';

interface ResumenDiarioCardProps {
  caloriasHoy: number;
  comidasHoyCount: number;
  platosGuardadosCount: number;
}

export const ResumenDiarioCard = ({
  caloriasHoy,
  comidasHoyCount,
  platosGuardadosCount,
}: ResumenDiarioCardProps) => (
  <View style={homeStyles.heroCard}>
    <View style={homeStyles.heroLabelRow}>
      <Text style={homeStyles.heroLabel}>Has comido en total hoy</Text>
      <View style={homeStyles.heroBadge}>
        <Text style={homeStyles.heroBadgeText}>🔥 Hoy</Text>
      </View>
    </View>

    <View style={homeStyles.heroValueRow}>
      <Text style={homeStyles.heroValue}>{formatearKcal(caloriasHoy)}</Text>
      <Text style={homeStyles.heroUnit}>kcal</Text>
    </View>

    <View style={homeStyles.heroDivider} />

    <View style={homeStyles.heroMetaRow}>
      <View style={homeStyles.heroMetaItem}>
        <Text style={homeStyles.heroMetaLabel}>Comidas hoy</Text>
        <Text style={homeStyles.heroMetaValue}>{comidasHoyCount}</Text>
      </View>
      <View style={homeStyles.heroMetaItem}>
        <Text style={homeStyles.heroMetaLabel}>Platos guardados</Text>
        <Text style={homeStyles.heroMetaValue}>{platosGuardadosCount}</Text>
      </View>
    </View>
  </View>
);

export default ResumenDiarioCard;
