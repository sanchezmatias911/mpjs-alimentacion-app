import { colors } from '@/theme/colors';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

export const LoadingView = () => (
  <View style={loadingStyles.container}>
    <ActivityIndicator size="large" color={colors.primary} />
  </View>
);

const loadingStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});

export default LoadingView;
