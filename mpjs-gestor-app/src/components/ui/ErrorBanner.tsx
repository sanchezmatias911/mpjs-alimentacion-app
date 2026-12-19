import { colors, radius } from '@/theme/colors';
import { StyleSheet, Text, View } from 'react-native';

interface ErrorBannerProps {
  message: string;
}

export const ErrorBanner = ({ message }: ErrorBannerProps) => (
  <View style={bannerStyles.card}>
    <Text style={bannerStyles.text}>{message}</Text>
  </View>
);

const bannerStyles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.dangerSoft,
    borderColor: colors.dangerBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: 12,
    marginBottom: 12,
  },
  text: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '500',
  },
});

export default ErrorBanner;
