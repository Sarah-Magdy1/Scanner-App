import { Ionicons } from '@expo/vector-icons';
import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { IconChipBg, IconChipColor } from '@/constants/theme';

type InfoRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  children: ReactNode;
};

export function InfoRow({ icon, label, children }: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoRowLeft}>
        <View style={styles.iconChip}>
          <Ionicons name={icon} size={16} color={IconChipColor} />
        </View>
        <Text style={styles.infoLabel}>{label}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  infoRowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconChip: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: IconChipBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoLabel: { fontSize: 11, color: '#9CA3AF', fontWeight: '600', letterSpacing: 0.3 },
});