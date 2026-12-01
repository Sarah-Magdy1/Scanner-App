import type { BarcodeScanningResult } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useCallback, useRef } from 'react';

import { scanQRSchema } from '@/schema/scan.schema';
import { useScanStore } from '@/store/scan.store';
import { useToastStore } from '@/store/toast.store';

function safeHaptic(fn: () => Promise<void>) {
  fn().catch(() => {});
}

export function useScanner() {
  const router = useRouter();
  const verifyQR = useScanStore((s) => s.verifyQR);
  const isVerifying = useScanStore((s) => s.isVerifying);
  const showToast = useToastStore((s) => s.show);

  const isLockedRef = useRef(false);

  const unlock = useCallback(() => {
    isLockedRef.current = false;
  }, []);

  const handleBarcodeScanned = useCallback(
    async (result: BarcodeScanningResult) => {
      if (isLockedRef.current) return;
      isLockedRef.current = true;

      const parsed = scanQRSchema.safeParse({ qr: result.data });

      if (!parsed.success) {
        showToast('Invalid QR code', 'error');
        safeHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error));
        setTimeout(unlock, 1500);
        return;
      }

      try {
        await verifyQR(parsed.data.qr);
        safeHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
        router.push('/scan-result');
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Verification failed';
        showToast(message, 'error');
        safeHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error));
        setTimeout(unlock, 1500);
      }
    },
    [verifyQR, router, showToast, unlock]
  );

  return { handleBarcodeScanned, isVerifying, unlock };
}