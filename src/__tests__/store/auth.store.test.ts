import { signIn as signInMock } from '@/service/auth.service';
import { useAuthStore } from '@/store/auth.store';

// Mock expo-secure-store
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(() => Promise.resolve(null)),
  setItemAsync: jest.fn(() => Promise.resolve()),
  deleteItemAsync: jest.fn(() => Promise.resolve()),
}));

// Mock the auth service
jest.mock('@/service/auth.service', () => ({
  signIn: jest.fn(),
}));

const mockSession = {
  user: {
    id: '1',
    email: 'test@porto.ae',
    name: 'Test User',
    mobile: '+201234567890',
    active: true,
    gateId: 1,
  },
  accessToken: 'mock-token-123',
};

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.setState({
      session: null,
      isLoading: false,
      error: null,
    });
    jest.clearAllMocks();
  });

  it('starts with null session', () => {
    expect(useAuthStore.getState().session).toBeNull();
    expect(useAuthStore.getState().isLoading).toBe(false);
    expect(useAuthStore.getState().error).toBeNull();
  });

  it('sets session on successful sign in', async () => {
    (signInMock as jest.Mock).mockResolvedValueOnce(mockSession);

    await useAuthStore
      .getState()
      .signIn({ email: 'test@porto.ae', password: '123456' });

    const state = useAuthStore.getState();
    expect(state.session).toEqual(mockSession);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('sets loading state during sign in', async () => {
    let resolveSignIn: (value: unknown) => void;
    (signInMock as jest.Mock).mockImplementation(
      () => new Promise((r) => { resolveSignIn = r; }),
    );

    const signInPromise = useAuthStore
      .getState()
      .signIn({ email: 'test@porto.ae', password: '123456' });

    expect(useAuthStore.getState().isLoading).toBe(true);

    resolveSignIn!(mockSession);
    await signInPromise;

    expect(useAuthStore.getState().isLoading).toBe(false);
  });

  it('sets error on failed sign in', async () => {
    (signInMock as jest.Mock).mockRejectedValueOnce(
      new Error('Invalid credentials'),
    );

    await expect(
      useAuthStore
        .getState()
        .signIn({ email: 'test@porto.ae', password: 'wrong' }),
    ).rejects.toThrow('Invalid credentials');

    const state = useAuthStore.getState();
    expect(state.error).toBe('Invalid credentials');
    expect(state.isLoading).toBe(false);
    expect(state.session).toBeNull();
  });

  it('clears session on sign out', () => {
    useAuthStore.setState({ session: mockSession });
    useAuthStore.getState().signOut();
    expect(useAuthStore.getState().session).toBeNull();
  });

  it('clears error', () => {
    useAuthStore.setState({ error: 'some error' });
    useAuthStore.getState().clearError();
    expect(useAuthStore.getState().error).toBeNull();
  });
});
