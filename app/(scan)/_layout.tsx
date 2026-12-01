/** @jsxImportSource nativewind */
import { Stack } from 'expo-router';

export default function ScanLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="scan-screen" />
      <Stack.Screen name="scan-result" />
    </Stack>
  );
}
