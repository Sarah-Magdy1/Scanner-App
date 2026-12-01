import axios, { isAxiosError } from 'axios';

import type { SignInPayload } from '@/schema/auth.schema';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  mobile: string;
  active: boolean;
  gateId: number;
};

export type AuthSession = {
  user: AuthUser;
  accessToken: string;
};

type LoginApiResponse = {
  success: boolean;
  statusCode: number;
  data: {
    accessToken: string;
    user: {
      id: number;
      name: string;
      mobile: string;
      email: string;
      active: boolean;
      gateId: number;
      createdAt: string;
      updatedAt: string;
    };
  };
};

type ApiErrorResponse = {
  success: boolean;
  statusCode: number;
  error: string;
  message: string;
};

export async function signIn(payload: SignInPayload): Promise<AuthSession> {
  if (!API_URL) {
    throw new Error('EXPO_PUBLIC_API_URL is missing');
  }

  try {
    const { data } = await axios.post<LoginApiResponse>(
      `${API_URL}/auth/login`,
      { email: payload.email, password: payload.password },
    );

    const { accessToken, user } = data.data;

    return {
      user: {
        id: String(user.id),
        email: user.email,
        name: user.name,
        mobile: user.mobile,
        active: user.active,
        gateId: user.gateId,
      },
      accessToken,
    };
  } catch (error) {
    if (isAxiosError<ApiErrorResponse>(error)) {
      const message =
        error.response?.data?.message || error.response?.data?.error;
      throw new Error(message || 'Something went wrong while signing in');
    }
    throw new Error('An unexpected error occurred');
  }
}