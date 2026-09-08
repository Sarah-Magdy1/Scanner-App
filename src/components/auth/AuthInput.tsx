import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

type AuthInputProps = Omit<TextInputProps, 'style'> & {
  label: string;
  error?: string;
  isPassword?: boolean;
  containerStyle?: object;
};

export function AuthInput({
  label,
  error,
  isPassword = false,
  containerStyle,
  ...inputProps
}: AuthInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      <Text style={styles.label}>{label}</Text>

      <View style={[styles.inputBox, error && styles.inputBoxError]}>
        <TextInput
          style={styles.input}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={isPassword && !showPassword}
          autoCapitalize="none"
          autoCorrect={false}
          {...inputProps}
        />

        {isPassword && (
          <Pressable onPress={() => setShowPassword((prev) => !prev)} hitSlop={10}>
            {showPassword ? (
              <EyeOff size={20} color="#6B7280" />
            ) : (
              <Eye size={20} color="#6B7280" />
            )}
          </Pressable>
        )}
      </View>

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 20 },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  inputBoxError: { borderColor: '#C41E3A' },
  input: { flex: 1, fontSize: 15, color: '#111827' },
  error: { color: '#C41E3A', fontSize: 12, marginTop: 6 },
});
