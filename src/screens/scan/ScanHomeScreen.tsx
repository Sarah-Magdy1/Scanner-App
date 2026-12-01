/** @jsxImportSource nativewind */
import { useRouter } from 'expo-router';
import { ChevronRight, Clock, QrCode } from 'lucide-react-native';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { AppHeader } from '@/components/common/AppHeader';

export function ScanHomeScreen() {
  const router = useRouter();

  const handleScanPress = () => router.push('/(scan)/scan-screen');

  return (
    <View className="flex-1 bg-white">
      <AppHeader />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-6"
        showsVerticalScrollIndicator={false}
      >
        {/* Title Section */}
        <View className="mb-5 mt-6">
          <Text className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-brand-red">
            Access Verification
          </Text>
          <Text className="mb-2 text-[26px] font-bold leading-[34px] text-gray-900">
            Ready for the next{'\n'}arrival.
          </Text>
          <Text className="text-[13px] leading-5 text-gray-400">
            Scan a resident or guest QR code to verify gate access.
          </Text>
        </View>

        {/* Scanner Card */}
        <TouchableOpacity
          className="mx-4 my-4 overflow-hidden rounded-[28px] bg-black"
          activeOpacity={0.9}
          onPress={handleScanPress}
        >

          {/* Decorative arcs */}
          <View
            className="absolute -right-[110px] -top-[110px] h-[220px] w-[220px] rounded-full border-[26px]"
            style={{ borderColor: 'rgba(130, 20, 40, 0.5)' }}
          />

          <View className="items-center justify-center h-[350px] ">
            {/* QR Icon with corner marks */}
            <View className="mb-8 h-[120px] w-[120px] items-center justify-center rounded-3xl border border-white/20 bg-white/15">
              <QrCode size={64} color="#afb2b6" />
              {/* Corner marks */}
              <View className="absolute -left-2 -top-2 h-6 w-6 border-l-2 border-t-2 border-brand-red rounded-tl-xl" />
              <View className="absolute -right-2 -top-2 h-6 w-6 border-r-2 border-t-2 border-brand-red rounded-tr-xl" />
              <View className="absolute -bottom-2 -left-2 h-6 w-6 border-b-2 border-l-2 border-brand-red rounded-bl-xl" />
              <View className="absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-brand-red rounded-br-xl" />
            </View>

            {/* Tap to scan */}
            <View className="mb-3 flex-row items-center gap-1">
              <Text className="text-[16px] font-bold text-white">
                Tap to scan
              </Text>
              <ChevronRight size={18} color="#db0000" />
            </View>

            <Text className="text-[9px] font-semibold uppercase tracking-[2px] text-gray-500">
              Camera opens securely
            </Text>
          </View>
        </TouchableOpacity>

        {/* Activity Card */}
        <TouchableOpacity
          className="flex-row items-center rounded-2xl border border-gray-100 bg-white px-4 py-4"
          activeOpacity={0.7}
          onPress={() => router.push('/(scan)/(tabs)/gate-logs')}
        >
          <View className="mr-3.5 h-10 w-10 items-center justify-center rounded-full bg-brand-red-light">
            <Clock size={18} color="#C41E3A" />
          </View>
          <View className="flex-1">
            <Text className="text-[14px] font-semibold text-gray-900">
              Today&apos;s gate activity
            </Text>
            <Text className="mt-0.5 text-[12px] text-gray-400">
              24 entries &middot; 17 exits
            </Text>
          </View>
          <ChevronRight size={18} color="#D1D5DB" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
