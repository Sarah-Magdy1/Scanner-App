/** @jsxImportSource nativewind */
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import type { TenantDetail } from '@/schema/scan.schema';

import { TenantCard } from './TenantCard';

type TenantDetailsCardProps = {
  tenants: TenantDetail[];
};

export function TenantDetailsCard({ tenants }: TenantDetailsCardProps) {
  if (tenants.length === 0) return null;

  return (
    <View className="mb-3 overflow-hidden rounded-2xl border border-red-200">
      {/* Header */}
      <View className="flex-row items-center justify-between border-b border-red-200 bg-brand-red-bg p-3.5">
        <View className="flex-row items-center gap-1.5">
          <Ionicons name="people-outline" size={16} color="#EF4444" />
          <Text className="text-[11px] font-bold tracking-wide text-brand-red">
            TENANT DETAILS
          </Text>
        </View>
        <View className="rounded-xl bg-brand-red px-2.5 py-0.5">
          <Text className="text-[11px] font-bold text-white">
            {tenants.length} tenants
          </Text>
        </View>
      </View>

      {/* Tenant grid */}
      <View className="bg-card-bg p-3.5">
        <View className="flex-row flex-wrap gap-2.5">
          {tenants.map((t, i) => (
            <TenantCard key={t.customer_id} tenant={t} index={i} />
          ))}
        </View>
      </View>
    </View>
  );
}
