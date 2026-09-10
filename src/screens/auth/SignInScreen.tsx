import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import { AuthButton } from '@/components/auth/AuthButton';
import { AuthInput } from '@/components/auth/AuthInput';
import { useSignIn } from '@/hooks/auth/useSignIn';
import { signInSchema, type SignInPayload } from '@/schema/auth.schema';

export function SignInScreen() {
  const { handleSignIn, isLoading, error, clearError } = useSignIn();
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSubscription = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      () => setKeyboardVisible(true)
    );
    const hideSubscription = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => setKeyboardVisible(false)
    );

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInPayload>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = (payload: SignInPayload) => {
    clearError();
    handleSignIn(payload);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          
          {/* Header */}
          {!isKeyboardVisible && (
            <>
              <View style={styles.header}>
                <Image
                  source={require('@/assets/images/logo.jpeg')}
                  style={styles.logo}
                  resizeMode="contain"
                />
                <Text style={styles.subtitle}>ACCESS CONTROL SYSTEM</Text>
              </View>
              <View style={styles.divider} />
            </>
          )}

          {/* Form - ينزل لتحت شوية وقت الكيبورد */}
          <View
            style={[
              styles.formContainer,
              isKeyboardVisible && styles.formContainerKeyboardActive,
            ]}
          >
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <AuthInput
                  label="EMAIL ADDRESS"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="admin@porto.ae"
                  keyboardType="email-address"
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <AuthInput
                  label="PASSWORD"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  isPassword
                  error={errors.password?.message}
                />
              )}
            />

            {error && <Text style={styles.formError}>{error}</Text>}

            <AuthButton
              title="Sign In"
              onPress={handleSubmit(onSubmit)}
              isLoading={isLoading}
            />
          </View>

          {!isKeyboardVisible && (
            <Text style={styles.footer}>v2.4.1 · Porto Real Estate</Text>
          )}
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#FFFFFF' },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 32,
    backgroundColor: '#FFFFFF',
    marginTop: 60,
  },
  header: { alignItems: 'center', marginBottom: 40 },
  logo: { width: 140, height: 90, marginBottom: 8 },
  subtitle: {
    fontSize: 12,
    letterSpacing: 2,
    color: '#9CA3AF',
    marginTop: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: 32,
  },
  formContainer: {
    width: '100%',
  },
  formContainerKeyboardActive: {
    marginTop: 40, 
  },
  formError: {
    color: '#C41E3A',
    fontSize: 13,
    marginBottom: 16,
    textAlign: 'center',
  },
  footer: {
    marginTop: 'auto',
    textAlign: 'center',
    fontSize: 11,
    color: '#D1D5DB',
  },
});