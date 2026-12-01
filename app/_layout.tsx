/** @jsxImportSource nativewind */
import '../src/global.css';

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Toast } from '@/components/common/Toast';
import { useAuthStore } from '@/store/auth.store';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const session = useAuthStore((s) => s.session);
  const [ready, setReady] = useState(useAuthStore.persist.hasHydrated());

  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => setReady(true));
    const hydrated = useAuthStore.persist.hasHydrated();
    if (hydrated) {
      const id = requestAnimationFrame(() => setReady(true));
      return () => { unsub(); cancelAnimationFrame(id); };
    }
    const fallback = setTimeout(() => setReady(true), 3000);
    return () => {
      unsub();
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  if (!ready) return null;

  return (
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={!session}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Protected guard={!!session}>
          <Stack.Screen name="(scan)" />
        </Stack.Protected>
      </Stack>
      <Toast />
    </View>
  );
}
