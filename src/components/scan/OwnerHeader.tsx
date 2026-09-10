import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { BrandRed } from '@/constants/theme';
import { getInitial } from '@/utils/scan.utils';

type OwnerHeaderProps = {
  personName: string;
  personCode: string;
  personPhoto: string | null | undefined;
  isGranted: boolean;
  statusIconColor: string;
  statusTextColor: string;
  onLogout: () => void;
};

export function OwnerHeader({
  personName,
  personCode,
  personPhoto,
  isGranted,
  statusIconColor,
  statusTextColor,
  onLogout,
}: OwnerHeaderProps) {
  return (
    <View style={styles.ownerHeader}>
      <View style={styles.ownerPhotoWrap}>
        {personPhoto ? (
          <Image source={{ uri: personPhoto }} style={styles.ownerPhoto} />
        ) : (
          <View style={[styles.ownerPhoto, styles.ownerPhotoFallback]}>
            <Text style={styles.ownerPhotoInitial}>{getInitial(personName)}</Text>
          </View>
        )}
        <View style={[styles.ownerStatusDot, { backgroundColor: statusIconColor }]} />
      </View>
      <View style={styles.ownerInfo}>
        <Text style={styles.ownerLabel}>OWNER</Text>
        <Text style={styles.ownerName}>{personName}</Text>
        <Text style={styles.ownerCode}>{personCode}</Text>
        <View style={styles.ownerStatusRow}>
          <View style={[styles.dot, { backgroundColor: statusIconColor }]} />
          <Text style={[styles.ownerStatusText, { color: statusTextColor }]}>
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
  ownerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  ownerPhotoWrap: { position: 'relative', marginRight: 12 },
  ownerPhoto: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: BrandRed },
  ownerPhotoFallback: { backgroundColor: '#FCA5A5', justifyContent: 'center', alignItems: 'center' },
  ownerPhotoInitial: { color: '#FFFFFF', fontWeight: '700', fontSize: 20 },
  ownerStatusDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  ownerInfo: { flex: 1 },
  ownerLabel: { fontSize: 10, fontWeight: '700', color: BrandRed, letterSpacing: 0.5 },
  ownerName: { fontSize: 15, fontWeight: '700', color: '#111827', marginTop: 2 },
  ownerCode: { fontSize: 11, color: '#6B7280', marginTop: 1 },
  ownerStatusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 6 },
  ownerStatusText: { fontSize: 12, fontWeight: '600' },
  dot: { width: 7, height: 7, borderRadius: 3.5 },
});