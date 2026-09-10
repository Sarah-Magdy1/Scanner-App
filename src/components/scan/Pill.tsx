import { StyleSheet, Text, View } from 'react-native';

type PillProps = {
  label: string;
  color: string;
  bg: string;
};

export function Pill({ label, color, bg }: PillProps) {
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      <Text style={[styles.pillText, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20 },
  pillText: { fontSize: 12, fontWeight: '700' },
});