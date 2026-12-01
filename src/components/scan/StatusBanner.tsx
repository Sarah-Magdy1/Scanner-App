/** @jsxImportSource nativewind */
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

type StatusBannerProps = {
  isGranted: boolean;
  statusBg: string;
  statusIcon: string;
  statusText: string;
};

export function StatusBanner({
  isGranted,
  statusBg,
  statusIcon,
  statusText,
}: StatusBannerProps) {
  return (
    <View
      className="mb-3 flex-row items-center justify-between rounded-2xl p-4"
      style={{ backgroundColor: statusBg }}
    >
      <View className="flex-row items-start gap-2.5">
        <View
          className="mt-1.5 h-[7px] w-[7px] rounded-full"
          style={{ backgroundColor: statusIcon }}
        />
        <View>
          <Text className="mb-0.5 text-[10px] tracking-wide text-gray-500">
            QR STATUS
          </Text>
          <Text className="text-[17px] font-bold" style={{ color: statusText }}>
            {isGranted ? 'Active' : 'Not Active'}
          </Text>
        </View>
      </View>
      <Ionicons
        name={isGranted ? 'checkmark-circle' : 'close-circle'}
        size={26}
        color={statusIcon}
      />
    </View>
  );
}
