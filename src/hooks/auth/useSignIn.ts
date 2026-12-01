import { useCallback } from 'react';

import type { SignInPayload } from '@/schema/auth.schema';
import { useAuthStore } from '@/store/auth.store';

export function useSignIn() {
  const signInAction = useAuthStore((s) => s.signIn);
  const isLoading = useAuthStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);

  const handleSignIn = useCallback(
    async (payload: SignInPayload) => {
      try {
        // Auth guard in app/_layout.tsx redirects to scan on session change
        await signInAction(payload);
      } catch {
        // Error is already managed by the store
      }
    },
    [signInAction],
  );

  return { handleSignIn, isLoading, error, clearError };
}