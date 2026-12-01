/** @jsxImportSource nativewind */
import { Text, View } from 'react-native';

import { QRTypeColors, StatusColors } from '@/constants/theme';
import type { QRType, UnitStatus } from '@/schema/scan.schema';

import { InfoRow } from './InfoRow';
import { Pill } from './Pill';

type InfoCardProps = {
  qrType: QRType;
  unitNumber: string;
  unitStatus: UnitStatus;
};

export function InfoCard({ qrType, unitNumber, unitStatus }: InfoCardProps) {
  const typeColors = QRTypeColors[qrType] ?? { text: '#374151', bg: '#F3F4F6' };

  return (
    <>
      <View className="mb-3 rounded-2xl border border-card-border p-3.5 py-4">
        <InfoRow icon="layers-outline" label="QR TYPE">
          <Pill label={qrType} color={typeColors.text} bg={typeColors.bg} />
        </InfoRow>
      </View>

      <View className="mb-3 rounded-2xl border border-card-border p-3.5 py-4">
        <InfoRow icon="pricetag-outline" label="UNIT NUMBER">
          <Text className="text-base font-bold text-gray-900">{unitNumber}</Text>
        </InfoRow>
      </View>

      <View className="mb-3 rounded-2xl border border-card-border p-3.5 py-4">
        <InfoRow icon="shield-checkmark-outline" label="UNIT STATUS">
          <Pill
            label={unitStatus === 'active' ? 'Active' : 'Blocked'}
            color={unitStatus === 'active' ? StatusColors.active.text : StatusColors.inactive.text}
            bg={unitStatus === 'active' ? StatusColors.active.bg : StatusColors.inactive.bg}
          />
        </InfoRow>
      </View>
    </>
  );
}
