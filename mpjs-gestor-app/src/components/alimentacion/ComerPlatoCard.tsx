import { CalorieBadge } from '@/components/ui';
import { homeStyles } from '@/styles';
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
  <View style={homeStyles.card}>
    <View style={homeStyles.cardBody}>
      <Text style={homeStyles.cardTitle}>{plato.nombre}</Text>
      <CalorieBadge calorias={calorias} />
    </View>
    <TouchableOpacity
      style={[homeStyles.eatButton, ocupado && homeStyles.eatButtonDisabled]}
      disabled={deshabilitado}
      activeOpacity={0.8}
      onPress={() => onComer(plato)}
    >
      <Text style={homeStyles.eatButtonText}>{ocupado ? 'Guardando...' : 'Comer'}</Text>
    </TouchableOpacity>
  </View>
);

export default ComerPlatoCard;
