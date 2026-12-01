/** @jsxImportSource nativewind */
import { ActivityIndicator, Pressable, Text } from 'react-native';

type AuthButtonProps = {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
};

export function AuthButton({
  title,
  onPress,
  isLoading = false,
  disabled = false,
}: AuthButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      className={`mt-7 items-center justify-center rounded-[14px] bg-brand-red py-4 shadow-md shadow-brand-red/30 ${
        isDisabled ? 'opacity-60' : 'active:opacity-90'
      }`}
      onPress={onPress}
      disabled={isDisabled}
    >
      {isLoading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text className="text-base font-bold text-white">{title}</Text>
      )}
    </Pressable>
  );
}
