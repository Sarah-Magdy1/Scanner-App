import { render } from '@testing-library/react-native';

import { DefaultHeader } from '@/components/scan/DefaultHeader';

describe('DefaultHeader', () => {
  const defaultProps = {
    isGranted: true,
    statusIconColor: '#16a34a',
    statusTextColor: '#15803d',
    onLogout: jest.fn(),
  };

  it('renders "Scan Result" title', async () => {
    const { getByText } = await render(<DefaultHeader {...defaultProps} />);
    expect(getByText('Scan Result')).toBeTruthy();
  });

  it('shows "Active" when granted', async () => {
    const { getByText } = await render(<DefaultHeader {...defaultProps} />);
    expect(getByText('Active')).toBeTruthy();
  });

  it('shows "Not Active" when not granted', async () => {
    const { getByText } = await render(<DefaultHeader {...defaultProps} isGranted={false} />);
    expect(getByText('Not Active')).toBeTruthy();
  });
});
