import axios from 'axios';

import { scanResultSchema, type ScanResultData } from '@/schema/scan.schema';
import { api } from '@/service/api';

export type { ScanResultData };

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
      console.log('[scan.service] unexpected response shape:', parsed.error.format());
      throw new Error('Unexpected response shape from server');
    }

    return parsed.data;
  } catch (error) {
    if (error instanceof Error && error.message === 'Unexpected response shape from server') {
      throw error;
    }
    if (axios.isAxiosError<ApiErrorResponse>(error)) {
      console.log('[scan.service] request failed:', error.response?.status, error.response?.data);
      const message = error.response?.data?.message || error.response?.data?.error;
      throw new Error(message || 'Failed to verify QR code');
    }
    throw new Error('An unexpected error occurred');
  }
}




// import { scanResultSchema, type ScanResultData } from '@/schema/scan.schema';

// export type { ScanResultData };

// type VerifyApiResponse = {
//   success: boolean;
//   statusCode: number;
//   data: unknown;
// };

// type ApiErrorResponse = {
//   success: boolean;
//   statusCode: number;
//   error: string;
//   message: string;
// };

// // TODO: remove mock, revert to real API call once network/backend issue is fixed
// const MOCK_RESPONSES: Record<string, unknown> = {

//   owner_active: {
//     personCode: 'SORISO1827105',
//     personName: 'احمد حمدى حسين محمد',
//     personPhoto: '',
//     unitNumber: '223203',
//     unitStatus: 'active',
//     tenantDetails: [],
//     qrType: 'Owner',
//     qrStatus: 'active',
//     qrValid: true,
//     createdAt: null,
//     expiresAt: null,
//     validitySeconds: null,
//     ageSeconds: null,
//     remainingSeconds: null,
//     tenantStartDate: null,
//     tenantEndDate: null,
//   },
//   tenant_active: {
//     personCode: 'SORISO1915644',
//     personName: 'مراد محمد محمد مرسى',
//     personPhoto: '',
//     unitNumber: '24108',
//     unitStatus: 'active',
//     tenantDetails: [
//       {
//         customer_id: 50534,
//         mobile_number: '01066172682',
//         customer_name: 'مني السيد رياض',
//         id_number: '28203141200449',
//         ownership_type_id: 2,
//         ownership_type_name: 'مستأجر',
//         start_date: '2026-06-03',
//         end_date: '2026-06-10',
//       },
//     ],
//     qrType: 'Tenant',
//     qrStatus: 'active',
//     qrValid: true,
//     createdAt: '2026-09-09T10:43:36.000Z',
//     expiresAt: '2026-09-09T19:03:36.000Z',
//     validitySeconds: 30000,
//     ageSeconds: 72,
//     remainingSeconds: 29928,
//     tenantStartDate: '2026-06-03',
//     tenantEndDate: '2026-06-10',
//   },
//   tenant_expired: {
//     personCode: 'SORISO1915644',
//     personName: 'مراد محمد محمد مرسى',
//     personPhoto: '',
//     unitNumber: '24108',
//     unitStatus: 'active',
//     tenantDetails: [
//       {
//         customer_id: 50534,
//         mobile_number: '01066172682',
//         customer_name: 'مني السيد رياض',
//         id_number: '28203141200449',
//         ownership_type_id: 2,
//         ownership_type_name: 'مستأجر',
//         start_date: '2026-06-03',
//         end_date: '2026-06-10',
//       },
//     ],
//     qrType: 'Tenant',
//     qrStatus: 'expired',
//     qrValid: false,
//     createdAt: '2026-09-09T10:44:20.000Z',
//     expiresAt: '2026-09-09T10:45:20.000Z',
//     validitySeconds: 60,
//     ageSeconds: 72,
//     remainingSeconds: 0,
//     tenantStartDate: '2026-06-03',
//     tenantEndDate: '2026-06-10',
//   },
//   guest_valid: {
//     personCode: 'SORISO1909872',
//     personName: 'حسين على حسين عبد اللطيف',
//     personPhoto: '',
//     unitNumber: '102006',
//     unitStatus: 'active',
//     tenantDetails: [],
//     qrType: 'Guest Invitation',
//     qrStatus: 'active',
//     qrValid: true,
//     createdAt: '2026-09-09T10:47:35.000Z',
//     expiresAt: '2026-09-09T19:07:35.000Z',
//     validitySeconds: 30000,
//     ageSeconds: 71,
//     remainingSeconds: 29929,
//     tenantStartDate: null,
//     tenantEndDate: null,
//   },
// };

// // غيّري المفتاح ده يدويًا عشان تختبري الحالات المختلفة:
// // 'owner_blocked' | 'owner_active' | 'tenant_active' | 'tenant_expired' | 'guest_valid'
// const ACTIVE_MOCK_KEY: keyof typeof MOCK_RESPONSES = 'tenant_active';

// export async function verifyQRCode(qr: string): Promise<ScanResultData> {
//   await new Promise((resolve) => setTimeout(resolve, 500));

//   const parsed = scanResultSchema.safeParse(MOCK_RESPONSES[ACTIVE_MOCK_KEY]);
//   if (!parsed.success) {
//     console.log('[scan.service] mock response shape mismatch:', parsed.error.format());
//     throw new Error('Unexpected response shape from server');
//   }

//   return parsed.data;
// }

// // --- original implementation, restore this once backend connection works ---
// // export async function verifyQRCode(qr: string): Promise<ScanResultData> {
// //   try {
// //     const { data } = await api.post<VerifyApiResponse>('/scan/verify', { qr });
// //
// //     const parsed = scanResultSchema.safeParse(data.data);
// //     if (!parsed.success) {
// //       console.log('[scan.service] unexpected response shape:', parsed.error.format());
// //       throw new Error('Unexpected response shape from server');
// //     }
// //
// //     return parsed.data;
// //   } catch (error) {
// //     if (error instanceof Error && error.message === 'Unexpected response shape from server') {
// //       throw error;
// //     }
// //     if (axios.isAxiosError<ApiErrorResponse>(error)) {
// //       console.log('[scan.service] request failed:', error.response?.status, error.response?.data);
// //       const message = error.response?.data?.message || error.response?.data?.error;
// //       throw new Error(message || 'Failed to verify QR code');
// //     }
// //     throw new Error('An unexpected error occurred');
// //   }
// // }