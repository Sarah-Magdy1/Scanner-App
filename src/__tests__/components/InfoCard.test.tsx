import { render } from '@testing-library/react-native';

import { InfoCard } from '@/components/scan/InfoCard';

describe('InfoCard', () => {
  it('renders QR type, unit number, and unit status', async () => {
    const { getByText } = await render(
      <InfoCard qrType="Owner" unitNumber="223203" unitStatus="active" />,
    );
    expect(getByText('Owner')).toBeTruthy();
    expect(getByText('223203')).toBeTruthy();
    expect(getByText('Active')).toBeTruthy();
  });

  it('renders blocked status', async () => {
    const { getByText } = await render(
      <InfoCard qrType="Tenant" unitNumber="100" unitStatus="blocked" />,
    );
    expect(getByText('Blocked')).toBeTruthy();
  });

  it('renders all labels', async () => {
    const { getByText } = await render(
      <InfoCard qrType="Owner" unitNumber="1" unitStatus="active" />,
    );
    expect(getByText('QR TYPE')).toBeTruthy();
    expect(getByText('UNIT NUMBER')).toBeTruthy();
    expect(getByText('UNIT STATUS')).toBeTruthy();
  });
});
