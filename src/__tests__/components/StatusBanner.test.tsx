import { render } from '@testing-library/react-native';

import { StatusBanner } from '@/components/scan/StatusBanner';

describe('StatusBanner', () => {
  it('shows "Active" when granted', async () => {
    const { getByText } = await render(
      <StatusBanner
        isGranted={true}
        statusBg="#f0fdf4"
        statusIcon="#16a34a"
        statusText="#15803d"
      />,
    );
    expect(getByText('Active')).toBeTruthy();
    expect(getByText('QR STATUS')).toBeTruthy();
  });

  it('shows "Not Active" when not granted', async () => {
    const { getByText } = await render(
      <StatusBanner
        isGranted={false}
        statusBg="#fef2f2"
        statusIcon="#DC2626"
        statusText="#dc2626"
      />,
    );
    expect(getByText('Not Active')).toBeTruthy();
  });
});
