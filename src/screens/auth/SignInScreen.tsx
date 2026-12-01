/** @jsxImportSource nativewind */
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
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
      () => setKeyboardVisible(true),
    );
    const hideSubscription = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => setKeyboardVisible(false),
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
      className="flex-1 bg-white"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="mt-[60px] flex-1 bg-white px-6 pb-8 pt-20">
          {/* Header */}
          {!isKeyboardVisible && (
            <>
              <View className="mb-10 items-center">
                <Image
                  source={require('../../../assets/images/logo.jpeg')}
                  className="mb-2 h-[90px] w-[140px]"
                  resizeMode="contain"
                />
                <Text className="mt-4 text-xs tracking-[2px] text-gray-400">
                  ACCESS CONTROL SYSTEM
                </Text>
              </View>
              <View className="mb-8 h-px bg-gray-200" />
            </>
          )}

          {/* Form */}
          <View className={isKeyboardVisible ? 'mt-10 w-full' : 'w-full'}>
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

            {error && (
              <Text className="mb-4 text-center text-[13px] text-brand-red">
                {error}
              </Text>
            )}

            <AuthButton
              title="Sign In"
              onPress={handleSubmit(onSubmit)}
              isLoading={isLoading}
            />
          </View>

          {!isKeyboardVisible && (
            <Text className="mt-auto text-center text-[11px] text-gray-300">
              v2.4.1 · Porto Real Estate
            </Text>
          )}
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
