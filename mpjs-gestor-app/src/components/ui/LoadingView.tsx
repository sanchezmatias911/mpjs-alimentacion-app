import { loadingStyles } from '@/styles';
import { colors } from '@/theme/colors';
import { ActivityIndicator, View } from 'react-native';

export const LoadingView = () => (
  <View style={loadingStyles.container}>
    <ActivityIndicator size="large" color={colors.primary} />
  </View>
);

export default LoadingView;
