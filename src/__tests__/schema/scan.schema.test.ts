import {
  scanQRSchema,
  scanResultSchema,
  tenantDetailSchema,
  qrTypeSchema,
  unitStatusSchema,
  qrStatusSchema,
} from '@/schema/scan.schema';

describe('scanQRSchema', () => {
  it('accepts a non-empty QR string', () => {
    expect(scanQRSchema.safeParse({ qr: 'ABC123' }).success).toBe(true);
  });

  it('rejects an empty QR string', () => {
    expect(scanQRSchema.safeParse({ qr: '' }).success).toBe(false);
  });

  it('rejects missing qr field', () => {
    expect(scanQRSchema.safeParse({}).success).toBe(false);
  });
});

describe('qrTypeSchema', () => {
  it.each(['Owner', 'Tenant', 'Guest Invitation'])('accepts "%s"', (val) => {
    expect(qrTypeSchema.safeParse(val).success).toBe(true);
  });

  it('rejects an invalid type', () => {
    expect(qrTypeSchema.safeParse('Admin').success).toBe(false);
  });
});

describe('unitStatusSchema', () => {
  it('accepts "active"', () => {
    expect(unitStatusSchema.safeParse('active').success).toBe(true);
  });

  it('accepts "blocked"', () => {
    expect(unitStatusSchema.safeParse('blocked').success).toBe(true);
  });

  it('rejects unknown status', () => {
    expect(unitStatusSchema.safeParse('suspended').success).toBe(false);
  });
});

describe('qrStatusSchema', () => {
  it('accepts "active"', () => {
    expect(qrStatusSchema.safeParse('active').success).toBe(true);
  });

  it('accepts "expired"', () => {
    expect(qrStatusSchema.safeParse('expired').success).toBe(true);
  });

  it('rejects unknown status', () => {
    expect(qrStatusSchema.safeParse('revoked').success).toBe(false);
  });
});

describe('tenantDetailSchema', () => {
  const validTenant = {
    customer_id: 50534,
    mobile_number: '01066172682',
    customer_name: 'John Doe',
    id_number: '28203141200449',
    ownership_type_id: 2,
    ownership_type_name: 'Tenant',
    start_date: '2026-06-03',
    end_date: '2026-06-10',
  };

  it('accepts a valid tenant detail', () => {
    expect(tenantDetailSchema.safeParse(validTenant).success).toBe(true);
  });

  it('rejects when customer_id is missing', () => {
    const { customer_id, ...rest } = validTenant;
    expect(tenantDetailSchema.safeParse(rest).success).toBe(false);
  });

  it('rejects when customer_id is a string', () => {
    expect(
      tenantDetailSchema.safeParse({ ...validTenant, customer_id: 'abc' })
        .success,
    ).toBe(false);
  });
});

describe('scanResultSchema', () => {
  const validResult = {
    personCode: 'SORISO1827105',
    personName: 'Ahmed',
    personPhoto: null,
    unitNumber: '223203',
    unitStatus: 'active',
    tenantDetails: [],
    qrType: 'Owner',
    qrStatus: 'active',
    qrValid: true,
    createdAt: null,
    expiresAt: null,
    validitySeconds: null,
    ageSeconds: null,
    remainingSeconds: null,
    tenantStartDate: null,
    tenantEndDate: null,
  };

  it('accepts a valid owner scan result', () => {
    expect(scanResultSchema.safeParse(validResult).success).toBe(true);
  });

  it('accepts a tenant scan result with tenant details', () => {
    const tenantResult = {
      ...validResult,
      qrType: 'Tenant',
      tenantDetails: [
        {
          customer_id: 50534,
          mobile_number: '01066172682',
          customer_name: 'Jane',
          id_number: '12345678901234',
          ownership_type_id: 2,
          ownership_type_name: 'Tenant',
          start_date: '2026-06-03',
          end_date: '2026-06-10',
        },
      ],
    };
    expect(scanResultSchema.safeParse(tenantResult).success).toBe(true);
  });

  it('rejects when unitStatus is invalid', () => {
    expect(
      scanResultSchema.safeParse({ ...validResult, unitStatus: 'unknown' })
        .success,
    ).toBe(false);
  });

  it('rejects when qrType is invalid', () => {
    expect(
      scanResultSchema.safeParse({ ...validResult, qrType: 'Admin' }).success,
    ).toBe(false);
  });

  it('rejects when qrValid is not boolean', () => {
    expect(
      scanResultSchema.safeParse({ ...validResult, qrValid: 'yes' }).success,
    ).toBe(false);
  });
});
