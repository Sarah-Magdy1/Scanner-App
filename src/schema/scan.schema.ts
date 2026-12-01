import { z } from 'zod';

export const scanQRSchema = z.object({
  qr: z.string().min(1, 'QR code is empty'),
});

export type ScanQRPayload = z.infer<typeof scanQRSchema>;

export const tenantDetailSchema = z.object({
  customer_id: z.number(),
  mobile_number: z.string(),
  customer_name: z.string(),
  id_number: z.string(),
  ownership_type_id: z.number(),
  ownership_type_name: z.string(),
  start_date: z.string(),
  end_date: z.string(),
});

export type TenantDetail = z.infer<typeof tenantDetailSchema>;

export const qrTypeSchema = z.enum(['Owner', 'Tenant', 'Guest Invitation']);
export type QRType = z.infer<typeof qrTypeSchema>;

export const unitStatusSchema = z.enum(['active', 'blocked']);
export type UnitStatus = z.infer<typeof unitStatusSchema>;

export const qrStatusSchema = z.enum(['active', 'expired']);
export type QRStatus = z.infer<typeof qrStatusSchema>;

export const scanResultSchema = z.object({
  personCode: z.string(),
  personName: z.string(),
  personPhoto: z.string().nullable().optional(),
  unitNumber: z.string(),
  unitStatus: unitStatusSchema,
  tenantDetails: z.array(tenantDetailSchema),
  qrType: qrTypeSchema,
  qrStatus: qrStatusSchema,
  qrValid: z.boolean(),
  createdAt: z.string().nullable(),
  expiresAt: z.string().nullable(),
  validitySeconds: z.number().nullable(),
  ageSeconds: z.number().nullable(),
  remainingSeconds: z.number().nullable(),
  tenantStartDate: z.string().nullable(),
  tenantEndDate: z.string().nullable(),
});

export type ScanResultData = z.infer<typeof scanResultSchema>;

// ── Scan Logs ──

export const scanLogSchema = z.object({
  id: z.number(),
  scannerUserId: z.number(),
  scannerName: z.string().nullable(),
  scannerEmail: z.string().nullable(),
  gateId: z.number().nullable(),
  gateName: z.string().nullable(),
  locationId: z.number().nullable(),
  locationName: z.string().nullable(),
  externalStatus: z.number().nullable(),
  requestSucceeded: z.boolean(),
  qrValid: z.boolean(),
  found: z.boolean(),
  valid: z.boolean(),
  replayed: z.boolean().nullable(),
  type: z.string().nullable(),
  personCode: z.string().nullable(),
  personName: z.string().nullable(),
  photo: z.string().nullable(),
  errorMessage: z.string().nullable(),
  createdAt: z.string(),
});

export type ScanLog = z.infer<typeof scanLogSchema>;

export const scanLogMetaSchema = z.object({
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
  hasNextPage: z.boolean(),
  hasPrevPage: z.boolean(),
});

export type ScanLogMeta = z.infer<typeof scanLogMetaSchema>;