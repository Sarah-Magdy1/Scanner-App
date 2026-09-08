import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AuthButton } from '@/components/auth/AuthButton';
import { AuthInput } from '@/components/auth/AuthInput';
import { useSignIn } from '@/hooks/auth/useSignIn';
import { signInSchema, type SignInPayload } from '@/schema/auth.schema';

export function SignInScreen() {
  const { handleSignIn, isLoading, error, clearError } = useSignIn();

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
      <View style={styles.container}>
        <View style={styles.header}>
          <Image
            source={require('@/assets/images/logo.jpeg')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.subtitle}>ACCESS CONTROL SYSTEM</Text>
        </View>

        <View style={styles.divider} />

        <View>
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

        <Text style={styles.footer}>v2.4.1 · Porto Real Estate</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#FFFFFF' },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    backgroundColor: '#FFFFFF',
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
  formError: {
    color: '#C41E3A',
    fontSize: 13,
    marginBottom: 16,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 32,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 11,
    color: '#D1D5DB',
  },
});
