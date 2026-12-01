/** @jsxImportSource nativewind */
import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

type AuthInputProps = Omit<TextInputProps, 'style'> & {
  label: string;
  error?: string;
  isPassword?: boolean;
};

export function AuthInput({
  label,
  error,
  isPassword = false,
  ...inputProps
}: AuthInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className="mb-5">
      <Text className="mb-2 text-xs font-semibold tracking-wide text-gray-700">
        {label}
      </Text>

      <View
        className={`flex-row items-center justify-between rounded-xl border bg-card-bg px-4 py-1 ${
          error ? 'border-brand-red' : 'border-card-border'
        }`}
      >
        <TextInput
          className="flex-1 text-[15px] text-gray-900"
          placeholderTextColor="#9CA3AF"
          secureTextEntry={isPassword && !showPassword}
          autoCapitalize="none"
          autoCorrect={false}
          {...inputProps}
        />

        {isPassword && (
          <Pressable
            onPress={() => setShowPassword((prev) => !prev)}
            hitSlop={10}
          >
            {showPassword ? (
              <EyeOff size={20} color="#6B7280" />
            ) : (
              <Eye size={20} color="#6B7280" />
            )}
          </Pressable>
        )}
      </View>

      {error && (
        <Text className="mt-1.5 text-xs text-brand-red">{error}</Text>
      )}
    </View>
  );
}
