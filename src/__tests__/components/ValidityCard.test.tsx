import { render } from '@testing-library/react-native';

import { ValidityCard } from '@/components/scan/ValidityCard';

describe('ValidityCard', () => {
  it('renders formatted dates', async () => {
    const { getByText, getAllByText } = await render(
      <ValidityCard
        createdAt="2026-09-09T10:43:36.000Z"
        expiresAt="2026-09-09T19:03:36.000Z"
      />,
    );
    expect(getByText('VALIDITY PERIOD')).toBeTruthy();
    expect(getByText('Valid From')).toBeTruthy();
    expect(getByText('Valid To')).toBeTruthy();
    expect(getAllByText(/09 Sep 2026/)).toHaveLength(2);
  });

  it('renders dashes for null dates', async () => {
    const { getAllByText } = await render(<ValidityCard createdAt={null} expiresAt={null} />);
    expect(getAllByText('—')).toHaveLength(2);
  });
});
