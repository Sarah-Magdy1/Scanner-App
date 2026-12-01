import { default as axios } from 'axios';

import { useAuthStore } from '@/store/auth.store';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

// Attach the access token automatically to every request
api.interceptors.request.use((config) => {
  if (!process.env.EXPO_PUBLIC_API_URL) {
    return Promise.reject(new Error('EXPO_PUBLIC_API_URL is missing'));
  }
  const token = useAuthStore.getState().session?.accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Sign out automatically on 401 (expired/invalid token)
api.interceptors.response.use(
  (r) => r,
  (error) => {
    if (error.response?.status === 401) useAuthStore.getState().signOut();
    return Promise.reject(error);
  },
);