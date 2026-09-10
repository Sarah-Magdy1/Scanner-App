import { useRouter } from 'expo-router';
import { ChevronRight, LogOut, QrCode } from 'lucide-react-native';
import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useAuthStore } from '@/store/auth.store';

export function ScanHomeScreen() {
  const router = useRouter();
  const signOut = useAuthStore((s) => s.signOut);
  const pulse = useRef(new Animated.Value(0)).current;

useEffect(() => {
  const loop = Animated.loop(
    Animated.sequence([
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1700,
        useNativeDriver: true,
      }),

      Animated.timing(pulse, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: true,
      }),
    ])
  );

  loop.start();

  return () => loop.stop();
}, [pulse]);

    const glowScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0, 1.15] });
    const glowOpacity = pulse.interpolate({
      inputRange: [0, 1],
      outputRange: [0.05, 0.15],
    });
  const handleScanPress = () => {
    router.push('/(scan)/scan-screen');
  };

const handleLogout = () => {
  signOut();
  router.replace('/(auth)/sign-in');
};  

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.headerIcon}>
            <QrCode size={18} color="#C41E3A" />
          </View>
          <Text style={styles.headerTitle}>My Porto Scanner</Text>
        </View>

        <TouchableOpacity onPress={handleLogout} hitSlop={12}>
          <LogOut size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <View style={styles.frameWrapper}>
          <Animated.View
            style={[
              styles.glow,
              { opacity: glowOpacity, transform: [{ scale: glowScale }] },
            ]}
          />

          <View style={styles.frame}>
            <QrCode size={72} color="#D1D5DB" />

            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
          </View>
        </View>

        <Text style={styles.hint}>Point camera at QR code to verify access</Text>

        <TouchableOpacity style={styles.scanButton} onPress={handleScanPress}>
          <QrCode size={20} color="#FFFFFF" />
          <Text style={styles.scanButtonText}>Scan QR Code</Text>
          <ChevronRight size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>Porto Real Estate • Access Control</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 36,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  frameWrapper: {
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
glow: {
  position: 'absolute',
  width: 320,
  height: 320,
  borderRadius: 32,
  borderWidth: 1,
  borderColor: 'rgba(229, 30, 58, 0.3)',
  shadowColor: 'rgba(229, 30, 58, 0.5)',
  shadowOpacity: 0.04,
  shadowRadius: 25,
  shadowOffset: { width: 0, height: 0 },
  elevation: 3,

  boxShadow: '0 0 25px rgba(196, 30, 58, 0.04)',
},
  frame: {
    width: 200,
    height: 200,
    borderRadius: 20,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    boxShadow: '0 0 20px rgba(229, 30, 58, 0.3)',
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: '#C41E3A',
  },
  cornerTL: {
    top: 9,
    left: 9,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderTopLeftRadius: 1,
  },
  cornerTR: {
    top: 9,
    right: 9,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderTopRightRadius: 1,
  },
  cornerBL: {
    bottom: 9,
    left: 9,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderBottomLeftRadius: 1,
  },
  cornerBR: {
    bottom: 9,
    right: 9,
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderBottomRightRadius: 1,
  },
  hint: { fontSize: 13, color: '#9CA3AF', marginBottom: 30, textAlign: 'center' , paddingTop: 16 , letterSpacing: 1.6},
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#C41E3A',
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: 16,
    width: '95%',
    justifyContent: 'center',
  },
  scanButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#D1D5DB',
    paddingBottom: 24,
  },
});