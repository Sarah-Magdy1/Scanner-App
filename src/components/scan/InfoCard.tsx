import { QRTypeColors, StatusColors } from '@/constants/theme';
import type { QRType, UnitStatus } from '@/schema/scan.schema';

import { StyleSheet, Text, View } from 'react-native';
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
      <View style={styles.card}>
        <InfoRow icon="layers-outline" label="QR TYPE">
          <Pill label={qrType} color={typeColors.text} bg={typeColors.bg} />
        </InfoRow>
      </View>

      <View style={styles.card}>
        <InfoRow icon="pricetag-outline" label="UNIT NUMBER">
          <Text style={styles.valueBold}>{unitNumber}</Text>
        </InfoRow>
      </View>

      <View style={styles.card}>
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

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    marginBottom: 12,
    paddingVertical: 16,
  },
  valueBold: { fontSize: 16, fontWeight: '700', color: '#111827' },
});