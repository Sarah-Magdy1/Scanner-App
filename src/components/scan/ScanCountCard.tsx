import { StyleSheet, View } from 'react-native';

import { BrandRed } from '@/constants/theme';

import { Text } from 'react-native';
import { InfoRow } from './InfoRow';

type ScanCountCardProps = {
  count: number;
};

function ScanCountBadges({ count }: { count: number }) {
  const shown = Math.min(count, 6);
  return (
    <View style={styles.scanBadgesRow}>
      {Array.from({ length: shown }).map((_, i) => (
        <View key={i} style={styles.scanBadge}>
          <Text style={styles.scanBadgeText}>{i + 1}</Text>
        </View>
      ))}
    </View>
  );
}

export function ScanCountCard({ count }: ScanCountCardProps) {
  return (
    <View style={styles.card}>
      <InfoRow icon="scan-outline" label="NUMBER OF SCANS">
        <ScanCountBadges count={count} />
      </InfoRow>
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
  scanBadgesRow: { flexDirection: 'row', gap: 6 },
  scanBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: BrandRed,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
});