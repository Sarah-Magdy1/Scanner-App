import axios from 'axios';

import type { SignInPayload } from '@/schema/auth.schema';

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export type AuthSession = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
};

export async function signIn(payload: SignInPayload): Promise<AuthSession> {
  const username = payload.email.split('@')[0];

  const { data } = await axios.post('https://dummyjson.com/auth/login', {
    username,
    password: payload.password,
  });

  return {
    user: {
      id: String(data.id),
      email: data.email,
      name: `${data.firstName} ${data.lastName}`,
      role: 'user',
    },
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  };
}