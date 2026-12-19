import { homeStyles, moduleIconToneStyles } from '@/styles';
import type { ModuleAccentTone } from '@/styles';
import { Text, TouchableOpacity, View } from 'react-native';

export interface ModuloCardProps {
  icon: string;
  title: string;
  description: string;
  accentTone: ModuleAccentTone;
  onPress: () => void;
}

export const ModuloCard = ({
  icon,
  title,
  description,
  accentTone,
  onPress,
}: ModuloCardProps) => (
  <TouchableOpacity style={homeStyles.moduleCard} activeOpacity={0.8} onPress={onPress}>
    <View style={[homeStyles.moduleIconBox, moduleIconToneStyles[accentTone]]}>
      <Text style={homeStyles.moduleIconText}>{icon}</Text>
    </View>

    <View style={homeStyles.moduleBody}>
      <Text style={homeStyles.moduleTitle}>{title}</Text>
      <Text style={homeStyles.moduleDescription}>{description}</Text>
    </View>

    <Text style={homeStyles.moduleChevron}>›</Text>
  </TouchableOpacity>
);

export default ModuloCard;
