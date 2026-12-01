import { verifyQRCode as verifyQRCodeMock } from '@/service/scan.service';
import { useScanStore } from '@/store/scan.store';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(() => Promise.resolve(null)),
    setItem: jest.fn(() => Promise.resolve()),
    removeItem: jest.fn(() => Promise.resolve()),
  },
}));

// Mock the scan service
jest.mock('@/service/scan.service', () => ({
  verifyQRCode: jest.fn(),
}));

const mockResult = {
  personCode: 'SORISO1827105',
  personName: 'Ahmed',
  personPhoto: null,
  unitNumber: '223203',
  unitStatus: 'active' as const,
  tenantDetails: [],
  qrType: 'Owner' as const,
  qrStatus: 'active' as const,
  qrValid: true,
  createdAt: null,
  expiresAt: null,
  validitySeconds: null,
  ageSeconds: null,
  remainingSeconds: null,
  tenantStartDate: null,
  tenantEndDate: null,
};

describe('useScanStore', () => {
  beforeEach(() => {
    useScanStore.setState({
      isVerifying: false,
      error: null,
      result: null,
      scanCount: 0,
      scanCountByPerson: {},
    });
    jest.clearAllMocks();
  });

  it('starts with clean state', () => {
    const state = useScanStore.getState();
    expect(state.isVerifying).toBe(false);
    expect(state.result).toBeNull();
    expect(state.error).toBeNull();
    expect(state.scanCount).toBe(0);
  });

  it('sets result on successful verify', async () => {
    (verifyQRCodeMock as jest.Mock).mockResolvedValueOnce(mockResult);

    await useScanStore.getState().verifyQR('test-qr');

    const state = useScanStore.getState();
    expect(state.result).toEqual(mockResult);
    expect(state.isVerifying).toBe(false);
  });

  it('increments scan count per person', async () => {
    (verifyQRCodeMock as jest.Mock).mockResolvedValue(mockResult);

    await useScanStore.getState().verifyQR('qr1');
    expect(useScanStore.getState().scanCount).toBe(1);
    expect(
      useScanStore.getState().scanCountByPerson['SORISO1827105'],
    ).toBe(1);

    await useScanStore.getState().verifyQR('qr2');
    expect(useScanStore.getState().scanCount).toBe(2);
    expect(
      useScanStore.getState().scanCountByPerson['SORISO1827105'],
    ).toBe(2);
  });

  it('sets error on failed verify', async () => {
    (verifyQRCodeMock as jest.Mock).mockRejectedValueOnce(
      new Error('Network error'),
    );

    await expect(useScanStore.getState().verifyQR('bad-qr')).rejects.toThrow(
      'Network error',
    );

    const state = useScanStore.getState();
    expect(state.error).toBe('Network error');
    expect(state.isVerifying).toBe(false);
  });

  it('sets isVerifying during request', async () => {
    let resolveVerify: (value: unknown) => void;
    (verifyQRCodeMock as jest.Mock).mockImplementation(
      () => new Promise((r) => { resolveVerify = r; }),
    );

    const promise = useScanStore.getState().verifyQR('qr');
    expect(useScanStore.getState().isVerifying).toBe(true);

    resolveVerify!(mockResult);
    await promise;
    expect(useScanStore.getState().isVerifying).toBe(false);
  });

  it('clears result', () => {
    useScanStore.setState({ result: mockResult });
    useScanStore.getState().clearResult();
    expect(useScanStore.getState().result).toBeNull();
  });
});
