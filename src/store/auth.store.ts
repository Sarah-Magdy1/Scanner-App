import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

import type { SignInPayload } from '@/schema/auth.schema';
import { signIn as signInRequest, type AuthSession } from '@/service/auth.service';
// SecureStore can throw (Keystore invalidated, corrupted value, unsupported platform).
// Never let that block the app: treat any failure as "no saved session".
const secureStorage: StateStorage = {
  getItem: async (name) => {
    try {
      return await SecureStore.getItemAsync(name);
    } catch {
      return null;
    }
  },
  setItem: async (name, value) => {
    try {
      await SecureStore.setItemAsync(name, value);
    } catch {}
  },
  removeItem: async (name) => {
    try {
      await SecureStore.deleteItemAsync(name);
    } catch {}
  },
};

type AuthStore = {
  session: AuthSession | null;
  isLoading: boolean;
  error: string | null;
  signIn: (payload: SignInPayload) => Promise<void>;
  signOut: () => void;
  clearError: () => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      session: null,
      isLoading: false,
      error: null,

      signIn: async (payload) => {
        set({ isLoading: true, error: null });
        try {
          const session = await signInRequest(payload);
          set({ session, isLoading: false });
        } catch (err) {
          const message =
            err instanceof Error ? err.message : 'Sign in failed. Please try again.';
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      signOut: () => set({ session: null, error: null }),

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => secureStorage),
      partialize: (state) => ({ session: state.session }),
    },
  ),
  
);