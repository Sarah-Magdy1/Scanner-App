import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

type StatusBannerProps = {
  isGranted: boolean;
  statusBg: string;
  statusIcon: string;
  statusText: string;
};

export function StatusBanner({ isGranted, statusBg, statusIcon, statusText }: StatusBannerProps) {
  return (
    <View style={[styles.statusBanner, { backgroundColor: statusBg }]}>
      <View style={styles.statusBannerLeft}>
        <View style={[styles.dot, { backgroundColor: statusIcon }]} />
        <View>
          <Text style={styles.statusBannerLabel}>QR STATUS</Text>
          <Text style={[styles.statusBannerValue, { color: statusText }]}>
            {isGranted ? 'Active' : 'Not Active'}
          </Text>
        </View>
      </View>
      <Ionicons
        name={isGranted ? 'checkmark-circle' : 'close-circle'}
        size={26}
        color={statusIcon}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  statusBanner: {
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingVertical: 16,
  },
  statusBannerLeft: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  statusBannerLabel: { fontSize: 10, color: '#6B7280', letterSpacing: 0.5, marginBottom: 2 },
  statusBannerValue: { fontSize: 17, fontWeight: '700' },
  dot: { width: 7, height: 7, borderRadius: 3.5 },
});