import axios from 'axios';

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
  try {
    const { data } = await axios.post<LoginApiResponse>(`${API_URL}/auth/login`, {
      email: payload.email,
      password: payload.password,
    });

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
    if (axios.isAxiosError<ApiErrorResponse>(error)) {
      console.log('[auth.service] login failed:', error.response?.status, error.response?.data);
      const message = error.response?.data?.message || error.response?.data?.error;
      throw new Error(message || 'Something went wrong while signing in');
    }
    console.log('[auth.service] non-axios error:', error);
    throw new Error('An unexpected error occurred');
  }
}

// import type { SignInPayload } from '@/schema/auth.schema';

// const API_URL = process.env.EXPO_PUBLIC_API_URL;

// export type AuthUser = {
//   id: string;
//   email: string;
//   name: string;
//   mobile: string;
//   active: boolean;
//   gateId: number;
// };

// export type AuthSession = {
//   user: AuthUser;
//   accessToken: string;
// };

// type LoginApiResponse = {
//   success: boolean;
//   statusCode: number;
//   data: {
//     accessToken: string;
//     user: {
//       id: number;
//       name: string;
//       mobile: string;
//       email: string;
//       active: boolean;
//       gateId: number;
//       createdAt: string;
//       updatedAt: string;
//     };
//   };
// };

// type ApiErrorResponse = {
//   success: boolean;
//   statusCode: number;
//   error: string;
//   message: string;
// };

// // TODO: remove mock, revert to real API call once network/backend issue is fixed
// export async function signIn(payload: SignInPayload): Promise<AuthSession> {
//   await new Promise((resolve) => setTimeout(resolve, 500));

//   return {
//     accessToken: 'mock-token',
//     user: {
//       id: '1',
//       name: 'mostafa',
//       mobile: '+201121299368',
//       email: payload.email,
//       active: true,
//       gateId: 1,
//     },
//   };
// }

// // --- original implementation, restore this once backend connection works ---
// // export async function signIn(payload: SignInPayload): Promise<AuthSession> {
// //   try {
// //     const { data } = await axios.post<LoginApiResponse>(`${API_URL}/auth/login`, {
// //       email: payload.email,
// //       password: payload.password,
// //     });
// //
// //     const { accessToken, user } = data.data;
// //
// //     return {
// //       user: {
// //         id: String(user.id),
// //         email: user.email,
// //         name: user.name,
// //         mobile: user.mobile,
// //         active: user.active,
// //         gateId: user.gateId,
// //       },
// //       accessToken,
// //     };
// //   } catch (error) {
// //     if (axios.isAxiosError<ApiErrorResponse>(error)) {
// //       console.log('[auth.service] login failed:', error.response?.status, error.response?.data);
// //       const message = error.response?.data?.message ||