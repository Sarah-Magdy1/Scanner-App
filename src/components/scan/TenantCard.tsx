import { StyleSheet, Text, View } from 'react-native';

import { CardBorder } from '@/constants/theme';
import type { TenantDetail } from '@/schema/scan.schema';
import { AVATAR_COLORS, getInitial } from '@/utils/scan.utils';

type TenantCardProps = {
  tenant: TenantDetail;
  index: number;
};

export function TenantCard({ tenant, index }: TenantCardProps) {
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return (
    <View style={styles.tenantCard}>
      <View style={[styles.tenantAvatar, { backgroundColor: color }]}>
        <Text style={styles.tenantAvatarText}>{getInitial(tenant.customer_name)}</Text>
      </View>
      <Text style={styles.tenantName} numberOfLines={1}>
        {tenant.customer_name}
      </Text>
      <Text style={styles.tenantId}>TNT-{tenant.customer_id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tenantCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: CardBorder,
  },
  tenantAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  tenantAvatarText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  tenantName: { fontSize: 13, fontWeight: '700', color: '#111827' },
  tenantId: { fontSize: 11, color: '#9CA3AF', marginTop: 2 },
});