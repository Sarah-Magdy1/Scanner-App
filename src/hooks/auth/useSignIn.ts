import { useRouter } from 'expo-router';
import { useCallback } from 'react';

import type { SignInPayload } from '@/schema/auth.schema';
import { useAuthStore } from '@/store/auth.store';

export function useSignIn() {
  const router = useRouter();
  const signInAction = useAuthStore((s) => s.signIn);
  const isLoading = useAuthStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);

  const handleSignIn = useCallback(
    async (payload: SignInPayload) => {
      try {
        await signInAction(payload);
        router.replace('/');
      } catch {
        // Error is already managed by the store
      }
    },
    [signInAction, router],
  );

  return { handleSignIn, isLoading, error, clearError };
}