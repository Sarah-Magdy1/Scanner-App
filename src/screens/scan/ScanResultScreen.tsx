import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { StatusColors } from '@/constants/theme';
import { useAuthStore } from '@/store/auth.store';
import { useScanStore } from '@/store/scan.store';

import { DefaultHeader } from '@/components/scan/DefaultHeader';
import { InfoCard } from '@/components/scan/InfoCard';
import { OwnerHeader } from '@/components/scan/OwnerHeader';
import { StatusBanner } from '@/components/scan/StatusBanner';
import { TenantDetailsCard } from '@/components/scan/TenantDetailsCard';
import { ValidityCard } from '@/components/scan/ValidityCard';

export function ScanResultScreen() {
  const router = useRouter();
  const result = useScanStore((s) => s.result);
  const clearResult = useScanStore((s) => s.clearResult);
  const signOut = useAuthStore((s) => s.signOut);

  const handleLogout = () => {
    signOut();
    router.replace('/(auth)/sign-in');
  };

  const handleScanAnother = () => {
    clearResult();
    router.replace('/(scan)/scan-screen');
  };

  const isGranted = useMemo(() => {
    if (!result) return false;
    return result.unitStatus !== 'blocked' && result.qrStatus !== 'expired' && result.qrValid;
  }, [result]);

  if (!result) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No Data Found</Text>
        <TouchableOpacity style={styles.button} onPress={handleScanAnother}>
          <Text style={styles.buttonText}>Scan Another</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const status = isGranted ? StatusColors.active : StatusColors.inactive;
  const hasValidity = !!result.createdAt && !!result.expiresAt;
  const isOwner = result.qrType === 'Owner';

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header — يتغير حسب نوع الـ case */}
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

        <InfoCard qrType={result.qrType} unitNumber={result.unitNumber} unitStatus={result.unitStatus} />

        {hasValidity && <ValidityCard createdAt={result.createdAt} expiresAt={result.expiresAt} />}

        <TenantDetailsCard tenants={result.tenantDetails} />
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={handleScanAnother}>
        <Ionicons name="qr-code-outline" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
        <Text style={styles.buttonText}>Scan Another</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', paddingVertical: 20 },
  scrollContent: { padding: 16, paddingBottom: 8 },
  emptyText: { textAlign: 'center', marginTop: 100, color: '#6B7280' },
  button: {
    flexDirection: 'row',
    backgroundColor: '#C41E3A',
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 16,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});