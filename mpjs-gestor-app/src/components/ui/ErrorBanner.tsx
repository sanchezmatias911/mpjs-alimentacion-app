import { errorBannerStyles } from '@/styles';
import { Text, View } from 'react-native';

interface ErrorBannerProps {
  message: string;
}

export const ErrorBanner = ({ message }: ErrorBannerProps) => (
  <View style={errorBannerStyles.card}>
    <Text style={errorBannerStyles.text}>{message}</Text>
  </View>
);

export default ErrorBanner;
