import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useAuthStore } from '@/store/auth.store';

export default function Index() {
  const [hasHydrated, setHasHydrated] = useState(
    useAuthStore.persist.hasHydrated(),
  );
  const session = useAuthStore((state) => state.session);
  const signOut = useAuthStore((state) => state.signOut);

  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() =>
      setHasHydrated(true),
    );
    if (useAuthStore.persist.hasHydrated()) {
      setHasHydrated(true);
    }
    return unsub;
  }, []);

  if (!hasHydrated) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!session) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return (
    <View style={styles.center}>
      <Text style={styles.text}>Signed in as {session?.user?.email ?? 'user'}</Text>
      <Text style={styles.signOut} onPress={signOut}>
        Sign out
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  text: { fontSize: 16 },
  signOut: { color: '#C41E3A', fontSize: 14 },
});