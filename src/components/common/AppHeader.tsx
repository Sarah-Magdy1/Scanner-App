/** @jsxImportSource nativewind */
import { QrCode } from 'lucide-react-native';
import { Text, View } from 'react-native';

export function AppHeader() {
  return (
    <View className="flex-row items-center justify-between px-5 pb-3 pt-14">
      <View className="flex-row items-center gap-2.5">
        <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-red-light">
          <QrCode size={20} color="#C41E3A" />
        </View>
        <View>
          <Text className="text-base font-bold text-gray-900">My Porto</Text>
          <Text className="text-[10px] font-semibold uppercase tracking-[1.5px] text-gray-400">
            Gate Scanner
          </Text>
        </View>
      </View>
      <View className="flex-row items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5">
        <View className="h-2 w-2 rounded-full bg-green-500" />
        <Text className="text-[11px] font-bold uppercase text-green-600">
          Online
        </Text>
      </View>
    </View>
  );
}
