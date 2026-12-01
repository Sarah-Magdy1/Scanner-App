import { render } from '@testing-library/react-native';

import { OwnerHeader } from '@/components/scan/OwnerHeader';

describe('OwnerHeader', () => {
  const defaultProps = {
    personName: 'Ahmed Hassan',
    personCode: 'SORISO1827105',
    personPhoto: null as string | null,
    isGranted: true,
    statusIconColor: '#16a34a',
    statusTextColor: '#15803d',
    onLogout: jest.fn(),
  };

  it('renders person name and code', async () => {
    const { getByText } = await render(<OwnerHeader {...defaultProps} />);
    expect(getByText('Ahmed Hassan')).toBeTruthy();
    expect(getByText('SORISO1827105')).toBeTruthy();
  });

  it('renders OWNER label', async () => {
    const { getByText } = await render(<OwnerHeader {...defaultProps} />);
    expect(getByText('OWNER')).toBeTruthy();
  });

  it('shows initial when no photo', async () => {
    const { getByText } = await render(<OwnerHeader {...defaultProps} personPhoto={null} />);
    expect(getByText('A')).toBeTruthy();
  });

  it('shows active status when granted', async () => {
    const { getByText } = await render(<OwnerHeader {...defaultProps} isGranted={true} />);
    expect(getByText('Active')).toBeTruthy();
  });

  it('shows not active when not granted', async () => {
    const { getByText } = await render(<OwnerHeader {...defaultProps} isGranted={false} />);
    expect(getByText('Not Active')).toBeTruthy();
  });
});
