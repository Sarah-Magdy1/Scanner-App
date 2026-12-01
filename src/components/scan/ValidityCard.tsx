/** @jsxImportSource nativewind */
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { formatDate } from '@/utils/scan.utils';

type ValidityCardProps = {
  createdAt: string | null;
  expiresAt: string | null;
};

export function ValidityCard({ createdAt, expiresAt }: ValidityCardProps) {
  return (
    <View className="mb-3 rounded-2xl border border-card-border p-3.5">
      <View className="mb-2.5 flex-row items-center gap-2.5">
        <View className="h-[30px] w-[30px] items-center justify-center rounded-lg bg-chip-bg">
          <Ionicons name="calendar-outline" size={16} color="#EF4444" />
        </View>
        <Text className="text-[11px] font-semibold tracking-wide text-gray-400">
          VALIDITY PERIOD
        </Text>
      </View>

      <View className="flex-row gap-2.5">
        <View className="flex-1 rounded-xl border border-card-border bg-card-bg p-2.5 py-3">
          <Text className="mb-1 text-[10px] text-gray-400">Valid From</Text>
          <Text className="text-[13px] font-bold text-gray-900">
            {formatDate(createdAt)}
          </Text>
        </View>
        <View className="flex-1 rounded-xl border border-card-border bg-card-bg p-2.5 py-3">
          <Text className="mb-1 text-[10px] text-gray-400">Valid To</Text>
          <Text className="text-[13px] font-bold text-gray-900">
            {formatDate(expiresAt)}
          </Text>
        </View>
      </View>
    </View>
  );
}
