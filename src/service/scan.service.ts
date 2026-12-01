import { isAxiosError } from 'axios';

import { scanResultSchema, type ScanResultData, type ScanLog, type ScanLogMeta } from '@/schema/scan.schema';
import { api } from '@/service/api';

export type { ScanResultData, ScanLog, ScanLogMeta };

type VerifyApiResponse = {
  success: boolean;
  statusCode: number;
  data: unknown;
};

type ApiErrorResponse = {
  success: boolean;
  statusCode: number;
  error: string;
  message: string;
};

export async function verifyQRCode(qr: string): Promise<ScanResultData> {
  try {
    const { data } = await api.post<VerifyApiResponse>('/scan/verify', { qr });

    const parsed = scanResultSchema.safeParse(data.data);
    if (!parsed.success) {
      throw new Error('Unexpected response shape from server');
    }

    return parsed.data;
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === 'Unexpected response shape from server'
    ) {
      throw error;
    }
    if (isAxiosError<ApiErrorResponse>(error)) {
      const message =
        error.response?.data?.message || error.response?.data?.error;
      throw new Error(message || 'Failed to verify QR code');
    }
    throw new Error('An unexpected error occurred');
  }
}

type ScanLogsApiResponse = {
  success: boolean;
  statusCode: number;
  data: {
    items: ScanLog[];
    meta: ScanLogMeta;
  };
};

export async function fetchScanLogs(page = 1, limit = 50): Promise<{ items: ScanLog[]; meta: ScanLogMeta }> {
  try {
    const { data } = await api.get<ScanLogsApiResponse>('/scan-logs', {
      params: { page, limit },
    });
    return data.data;
  } catch (error) {
    if (isAxiosError(error)) {
      const message = error.response?.data?.message || error.response?.data?.error;
      throw new Error(message || 'Failed to fetch scan logs');
    }
    throw new Error('An unexpected error occurred');
  }
}
