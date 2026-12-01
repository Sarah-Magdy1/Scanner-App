/** @jsxImportSource nativewind */
import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';

type DefaultHeaderProps = {
  isGranted: boolean;
  statusIconColor: string;
  statusTextColor: string;
  onLogout: () => void;
};

export function DefaultHeader({
  isGranted,
  statusIconColor,
  statusTextColor,
  onLogout,
}: DefaultHeaderProps) {
  return (
    <View className="mb-4 flex-row items-center py-4">
      <View className="mr-2.5 h-9 w-9 items-center justify-center rounded-full bg-chip-bg">
        <Ionicons name="person-outline" size={18} color="#EF4444" />
      </View>

      <View className="flex-1">
        <Text className="text-[15px] font-bold text-gray-900">
          Scan Result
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
