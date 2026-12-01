/** @jsxImportSource nativewind */
import { Text, View } from 'react-native';

type PillProps = {
  label: string;
  color: string;
  bg: string;
};

export function Pill({ label, color, bg }: PillProps) {
  return (
    <View className="rounded-full px-2.5 py-1" style={{ backgroundColor: bg }}>
      <Text className="text-xs font-bold" style={{ color }}>
        {label}
      </Text>
    </View>
  );
}
