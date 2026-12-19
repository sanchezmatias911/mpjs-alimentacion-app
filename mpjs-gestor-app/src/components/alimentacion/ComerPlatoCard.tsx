import { CalorieBadge } from '@/components/ui';
import { styles } from '@/styles/home.style/home.style';
import { PlatoDB } from '@/types/databaseTypes/alimentacion.types';
import { Text, TouchableOpacity, View } from 'react-native';

interface ComerPlatoCardProps {
  plato: PlatoDB;
  calorias: number;
  ocupado: boolean;
  deshabilitado: boolean;
  onComer: (plato: PlatoDB) => void;
}

export const ComerPlatoCard = ({
  plato,
  calorias,
  ocupado,
  deshabilitado,
  onComer,
}: ComerPlatoCardProps) => (
  <View style={styles.card}>
    <View style={{ flex: 1, marginRight: 12 }}>
      <Text style={styles.cardTitle}>{plato.nombre}</Text>
      <CalorieBadge calorias={calorias} />
    </View>
    <TouchableOpacity
      style={[styles.eatButton, ocupado && { opacity: 0.6 }]}
      disabled={deshabilitado}
      activeOpacity={0.8}
      onPress={() => onComer(plato)}
    >
      <Text style={styles.eatButtonText}>{ocupado ? 'Guardando...' : 'Comer'}</Text>
    </TouchableOpacity>
  </View>
);

export default ComerPlatoCard;
