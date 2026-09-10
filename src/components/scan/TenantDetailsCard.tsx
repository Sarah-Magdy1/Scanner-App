import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { IconChipColor } from '@/constants/theme';
import type { TenantDetail } from '@/schema/scan.schema';

import { TenantCard } from './TenantCard';

type TenantDetailsCardProps = {
  tenants: TenantDetail[];
};

export function TenantDetailsCard({ tenants }: TenantDetailsCardProps) {
  if (tenants.length === 0) return null;

  return (
    <View style={styles.wrapper}>
      {/* Card 1: Header */}
      <View style={styles.tenantHeader}>
        <View style={styles.tenantHeaderLeft}>
          <Ionicons name="people-outline" size={16} color={IconChipColor} />
          <Text style={styles.tenantHeaderLabel}>TENANT DETAILS</Text>
        </View>
        <View style={styles.tenantCountBadge}>
          <Text style={styles.tenantCountText}>{tenants.length} tenants</Text>
        </View>
      </View>

      {/* Card 2: Tenants grid */}
      <View style={styles.tenantGridWrap}>
        <View style={styles.tenantGrid}>
          {tenants.map((t, i) => (
            <TenantCard key={t.customer_id} tenant={t} index={i} />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FECACA',
    marginBottom: 12,
    overflow: 'hidden',
  },
  tenantHeader: {
    backgroundColor: '#fef2f3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#FECACA',
  },
  tenantHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tenantHeaderLabel: { fontSize: 11, fontWeight: '700', color: '#e8203f', letterSpacing: 0.3 },
  tenantCountBadge: {
    backgroundColor: '#C41E3A',
    borderRadius: 12,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  tenantCountText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  tenantGridWrap: {
    backgroundColor: '#f9f9f9',
    padding: 14,
  },
  tenantGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, backgroundColor: 'transparent' },
});