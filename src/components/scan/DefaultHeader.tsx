import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { IconChipBg, IconChipColor } from '@/constants/theme';

type DefaultHeaderProps = {
  isGranted: boolean;
  statusIconColor: string;
  statusTextColor: string;
  onLogout: () => void;
};

export function DefaultHeader({
  isGranted,
  statusIconColor,
  statusTextColor,
  onLogout,
}: DefaultHeaderProps) {
  return (
    <View style={styles.defaultHeader}>
      <View style={styles.headerIconChip}>
        <Ionicons name="person-outline" size={18} color={IconChipColor} />
      </View>
      <View style={styles.headerTextWrap}>
        <Text style={styles.headerTitle}>Scan Result</Text>
        <View style={styles.ownerStatusRow}>
          <View style={[styles.dot, { backgroundColor: statusIconColor }]} />
          <Text style={[styles.headerStatusText, { color: statusTextColor }]}>
            {isGranted ? 'Active' : 'Not Active'}
          </Text>
        </View>
      </View>
      <TouchableOpacity onPress={onLogout} hitSlop={12}>
        <Ionicons name="exit-outline" size={20} color="#9CA3AF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  defaultHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, paddingVertical: 16 },
  headerIconChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: IconChipBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerTextWrap: { flex: 1 },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#111827' },
  headerStatusText: { fontSize: 12, fontWeight: '600' },
  ownerStatusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 3.5 },
});