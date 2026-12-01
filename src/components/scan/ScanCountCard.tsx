/** @jsxImportSource nativewind */
import { Text, View } from 'react-native';

import { InfoRow } from './InfoRow';

type ScanCountCardProps = {
  count: number;
};

function ScanCountBadges({ count }: { count: number }) {
  const shown = Math.min(count, 6);
  return (
    <View className="flex-row gap-1.5">
      {Array.from({ length: shown }).map((_, i) => (
        <View
          key={i}
          className="h-6 w-6 items-center justify-center rounded-full bg-brand-red"
        >
          <Text className="text-[11px] font-bold text-white">{i + 1}</Text>
        </View>
      ))}
    </View>
  );
}

export function ScanCountCard({ count }: ScanCountCardProps) {
  return (
    <View className="mb-3 rounded-2xl border border-card-border p-3.5">
      <InfoRow icon="scan-outline" label="NUMBER OF SCANS">
        <ScanCountBadges count={count} />
      </InfoRow>
    </View>
  );
}
