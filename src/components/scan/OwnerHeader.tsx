/** @jsxImportSource nativewind */
import { Ionicons } from '@expo/vector-icons';
import { Image, Text, TouchableOpacity, View } from 'react-native';

import { getInitial } from '@/utils/scan.utils';

type OwnerHeaderProps = {
  personName: string;
  personCode: string;
  personPhoto: string | null | undefined;
  isGranted: boolean;
  statusIconColor: string;
  statusTextColor: string;
  onLogout: () => void;
};

export function OwnerHeader({
  personName,
  personCode,
  personPhoto,
  isGranted,
  statusIconColor,
  statusTextColor,
  onLogout,
}: OwnerHeaderProps) {
  return (
    <View className="mb-4 flex-row items-center rounded-2xl bg-red-50 p-3.5">
      <View className="relative mr-3">
        {personPhoto ? (
          <Image
            source={{ uri: personPhoto }}
            className="h-14 w-14 rounded-full border-2 border-brand-red"
          />
        ) : (
          <View className="h-14 w-14 items-center justify-center rounded-full border-2 border-brand-red bg-red-300">
            <Text className="text-xl font-bold text-white">
              {getInitial(personName)}
            </Text>
          </View>
        )}
        <View
          className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white"
          style={{ backgroundColor: statusIconColor }}
        />
      </View>

      <View className="flex-1">
        <Text className="text-[10px] font-bold tracking-wide text-brand-red">
          OWNER
        </Text>
        <Text className="mt-0.5 text-[15px] font-bold text-gray-900">
          {personName}
        </Text>
        <Text className="mt-0.5 text-[11px] text-gray-500">
          {personCode}
        </Text>
        <View className="mt-1 flex-row items-center gap-1.5">
          <View
            className="h-[7px] w-[7px] rounded-full"
            style={{ backgroundColor: statusIconColor }}
          />
          <Text className="text-xs font-semibold" style={{ color: statusTextColor }}>
            {isGranted ? 'Active' : 'Not Active'}
          </Text>
        </View>
      </View>

      <TouchableOpacity onPress={onLogout} hitSlop={12}>
        <Ionicons name="exit-outline" size={20} color="#9CA3AF" />
      </TouchableOpacity>
    </View>
  );
}
