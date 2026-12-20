import { useKeyboardHeight } from '@/hooks/useKeyboardHeight';
import { formScrollStyles, getFormScrollPaddingStyle } from '@/styles';
import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface FormScrollViewProps {
  children: React.ReactNode;
}

const IOS_HEADER_OFFSET = 56;

/**
 * Contenedor para formularios que evita que el teclado tape los campos
 * tanto en iOS como en Android con modo edge-to-edge, y respeta el safe area inferior.
 */
export const FormScrollView = ({ children }: FormScrollViewProps) => {
  const insets = useSafeAreaInsets();
  const keyboardHeight = useKeyboardHeight();

  const paddingBottom =
    Platform.OS === 'android' && keyboardHeight > 0
      ? keyboardHeight + 40
      : Math.max(insets.bottom, 16) + 24;

  return (
    <KeyboardAvoidingView
      style={formScrollStyles.wrapper}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top + IOS_HEADER_OFFSET : 0}
    >
      <ScrollView
        contentContainerStyle={[
          formScrollStyles.contentBase,
          getFormScrollPaddingStyle(paddingBottom),
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default FormScrollView;
