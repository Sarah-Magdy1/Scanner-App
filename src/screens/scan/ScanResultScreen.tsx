/** @jsxImportSource nativewind */
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { StatusColors } from '@/constants/theme';
import { useAuthStore } from '@/store/auth.store';
import { useScanStore } from '@/store/scan.store';

import { DefaultHeader } from '@/components/scan/DefaultHeader';
import { InfoCard } from '@/components/scan/InfoCard';
import { OwnerHeader } from '@/components/scan/OwnerHeader';
import { ScanCountCard } from '@/components/scan/ScanCountCard';
import { StatusBanner } from '@/components/scan/StatusBanner';
import { TenantDetailsCard } from '@/components/scan/TenantDetailsCard';
import { ValidityCard } from '@/components/scan/ValidityCard';

export function ScanResultScreen() {
  const router = useRouter();
  const result = useScanStore((s) => s.result);
  const clearResult = useScanStore((s) => s.clearResult);
  const scanCount = useScanStore((s) => s.scanCountByPerson[result?.personCode ?? ''] ?? 0);
  const signOut = useAuthStore((s) => s.signOut);

  // Auth guard in app/_layout.tsx redirects to sign-in on signOut
  const handleLogout = () => {
    clearResult();
    signOut();
  };

  const handleScanAnother = () => {
    clearResult();
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(scan)/scan-screen');
    }
  };

  const isGranted = useMemo(() => {
    if (!result) return false;
    return (
      result.unitStatus !== 'blocked' &&
      result.qrStatus !== 'expired' &&
      result.qrValid
    );
  }, [result]);

  if (!result) {
    return (
      <View className="flex-1 bg-white py-5">
        <Text className="mt-24 flex-1 text-center text-gray-500">No Data Found</Text>
        <TouchableOpacity
          className="mx-4 mb-4 mt-auto items-center justify-center rounded-[14px] bg-brand-red py-4"
          onPress={handleScanAnother}
        >
          <Text className="text-[15px] font-bold text-white">
            Scan Another
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const status = isGranted ? StatusColors.active : StatusColors.inactive;
  const hasValidity = !!result.createdAt && !!result.expiresAt;
  const isOwner = result.qrType === 'Owner';

  return (
    <View className="flex-1 bg-white py-5">
      <ScrollView
        contentContainerClassName="p-4 pb-2"
        showsVerticalScrollIndicator={false}
      >
        {isOwner ? (
          <OwnerHeader
            personName={result.personName}
            personCode={result.personCode}
            personPhoto={result.personPhoto}
            isGranted={isGranted}
            statusIconColor={status.icon}
            statusTextColor={status.text}
            onLogout={handleLogout}
          />
        ) : (
          <DefaultHeader
            isGranted={isGranted}
            statusIconColor={status.icon}
            statusTextColor={status.text}
            onLogout={handleLogout}
          />
        )}

        <StatusBanner
          isGranted={isGranted}
          statusBg={status.bg}
          statusIcon={status.icon}
          statusText={status.text}
        />

        <InfoCard
          qrType={result.qrType}
          unitNumber={result.unitNumber}
          unitStatus={result.unitStatus}
        />

        {hasValidity && (
          <ValidityCard
            createdAt={result.createdAt}
            expiresAt={result.expiresAt}
          />
        )}

        <TenantDetailsCard tenants={result.tenantDetails} />

        <ScanCountCard count={scanCount} />
      </ScrollView>

      <TouchableOpacity
        className="mx-4 mb-4 flex-row items-center justify-center rounded-[14px] bg-brand-red py-4"
        onPress={handleScanAnother}
      >
        <Ionicons
          name="qr-code-outline"
          size={18}
          color="#FFFFFF"
          style={{ marginRight: 8 }}
        />
        <Text className="text-[15px] font-bold text-white">Scan Another</Text>
      </TouchableOpacity>
    </View>
  );
}