import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { verifyQRCode, type ScanResultData } from '@/service/scan.service';

type ScanStore = {
  isVerifying: boolean;
  error: string | null;
  result: ScanResultData | null;
  scanCount: number;
  scanCountByPerson: Record<string, number>;
  verifyQR: (qr: string) => Promise<void>;
  clearResult: () => void;
};

export const useScanStore = create<ScanStore>()(
  persist(
    (set, get) => ({
      isVerifying: false,
      error: null,
      result: null,
      scanCount: 0,
      scanCountByPerson: {},

      verifyQR: async (qr) => {
        set({ isVerifying: true, error: null });
        try {
          const result = await verifyQRCode(qr);
          const counts = { ...get().scanCountByPerson };
          counts[result.personCode] = (counts[result.personCode] ?? 0) + 1;
          set({
            result,
            isVerifying: false,
            scanCount: get().scanCount + 1,
            scanCountByPerson: counts,
          });
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Failed to verify QR code';
          set({ error: message, isVerifying: false });
          throw err;
        }
      },

      clearResult: () => set({ result: null }),
    }),
    {
      name: 'scan-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // نخزن عداد السكانات بس، مش الـ result أو isVerifying
      partialize: (state) => ({
        scanCount: state.scanCount,
        scanCountByPerson: state.scanCountByPerson,
      }),
    },
  ),
);