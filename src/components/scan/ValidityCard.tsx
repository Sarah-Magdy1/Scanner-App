import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { CardBg, IconChipBg, IconChipColor } from '@/constants/theme';
import { formatDate } from '@/utils/scan.utils';

type ValidityCardProps = {
  createdAt: string | null;
  expiresAt: string | null;
};

export function ValidityCard({ createdAt, expiresAt }: ValidityCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.validityHeader}>
        <View style={styles.iconChip}>
          <Ionicons name="calendar-outline" size={16} color={IconChipColor} />
        </View>
        <Text style={styles.infoLabel}>VALIDITY PERIOD</Text>
      </View>
      <View style={styles.validityRow}>
        <View style={styles.validityBox}>
          <Text style={styles.validityBoxLabel}>Valid From</Text>
          <Text style={styles.validityBoxValue}>{formatDate(createdAt)}</Text>
        </View>
        <View style={styles.validityBox}>
          <Text style={styles.validityBoxLabel}>Valid To</Text>
          <Text style={styles.validityBoxValue}>{formatDate(expiresAt)}</Text>
        </View>
      </View>
    </View>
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
  },
  iconChip: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: IconChipBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoLabel: { fontSize: 11, color: '#9CA3AF', fontWeight: '600', letterSpacing: 0.3 },
  validityHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  validityRow: { flexDirection: 'row', gap: 10 },
  validityBox: {
    flex: 1,
    backgroundColor: CardBg,
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 12,
  },
  validityBoxLabel: { fontSize: 10, color: '#9CA3AF', marginBottom: 4 },
  validityBoxValue: { fontSize: 13, fontWeight: '700', color: '#111827' },
});