import { styles } from '@/styles/home.style/home.style';
import { Text, TouchableOpacity, View } from 'react-native';

export interface ModuloCardProps {
  icon: string;
  title: string;
  description: string;
  accentBg: string;
  onPress: () => void;
}

export const ModuloCard = ({
  icon,
  title,
  description,
  accentBg,
  onPress,
}: ModuloCardProps) => {
  return (
    <TouchableOpacity
      style={styles.moduleCard}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={[styles.moduleIconBox, { backgroundColor: accentBg }]}>
        <Text style={styles.moduleIconText}>{icon}</Text>
      </View>

      <View style={styles.moduleBody}>
        <Text style={styles.moduleTitle}>{title}</Text>
        <Text style={styles.moduleDescription}>{description}</Text>
      </View>

      <Text style={styles.moduleChevron}>›</Text>
    </TouchableOpacity>
  );
};

export default ModuloCard;
