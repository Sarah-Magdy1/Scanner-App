import axios from 'axios';

import { useAuthStore } from '@/store/auth.store';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

// Attach the access token automatically to every request
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().session?.accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});