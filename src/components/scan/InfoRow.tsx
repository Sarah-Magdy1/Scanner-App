/** @jsxImportSource nativewind */
import { Ionicons } from '@expo/vector-icons';
import { ReactNode } from 'react';
import { Text, View } from 'react-native';

type InfoRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  children: ReactNode;
};

export function InfoRow({ icon, label, children }: InfoRowProps) {
  return (
    <View className="flex-row items-center justify-between py-1.5">
      <View className="flex-row items-center gap-2.5">
        <View className="h-[30px] w-[30px] items-center justify-center rounded-lg bg-chip-bg">
          <Ionicons name={icon} size={16} color="#EF4444" />
        </View>
        <Text className="text-[11px] font-semibold tracking-wide text-gray-400">
          {label}
        </Text>
      </View>
      {children}
    </View>
  );
}
