import { styles } from '@/styles/home.style/home.style';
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
  <View style={styles.heroCard}>
    <View style={styles.heroLabelRow}>
      <Text style={styles.heroLabel}>Has comido en total hoy</Text>
      <View style={styles.heroBadge}>
        <Text style={styles.heroBadgeText}>🔥 Hoy</Text>
      </View>
    </View>

    <View style={styles.heroValueRow}>
      <Text style={styles.heroValue}>{formatearKcal(caloriasHoy)}</Text>
      <Text style={styles.heroUnit}>kcal</Text>
    </View>

    <View style={styles.heroDivider} />

    <View style={[styles.heroMetaRow, { gap: 10 }]}>
      <View style={styles.heroMetaItem}>
        <Text style={styles.heroMetaLabel}>Comidas hoy</Text>
        <Text style={styles.heroMetaValue}>{comidasHoyCount}</Text>
      </View>
      <View style={styles.heroMetaItem}>
        <Text style={styles.heroMetaLabel}>Platos guardados</Text>
        <Text style={styles.heroMetaValue}>{platosGuardadosCount}</Text>
      </View>
    </View>
  </View>
);

export default ResumenDiarioCard;
