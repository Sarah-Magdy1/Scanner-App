/** @jsxImportSource nativewind */
import { Text, View } from 'react-native';

import { AVATAR_COLORS } from '@/constants/theme';
import type { TenantDetail } from '@/schema/scan.schema';
import { getInitial } from '@/utils/scan.utils';

type TenantCardProps = {
  tenant: TenantDetail;
  index: number;
};

export function TenantCard({ tenant, index }: TenantCardProps) {
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <View className="w-[47%] rounded-xl border border-card-border bg-white p-3">
      <View
        className="mb-2 h-8 w-8 items-center justify-center rounded-full"
        style={{ backgroundColor: color }}
      >
        <Text className="text-sm font-bold text-white">
          {getInitial(tenant.customer_name)}
        </Text>
      </View>
      <Text className="text-[13px] font-bold text-gray-900" numberOfLines={1}>
        {tenant.customer_name}
      </Text>
      <Text className="mt-0.5 text-[11px] text-gray-400">
        TNT-{tenant.customer_id}
      </Text>
    </View>
  );
}
