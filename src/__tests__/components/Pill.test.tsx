import { render } from '@testing-library/react-native';

import { Pill } from '@/components/scan/Pill';

describe('Pill', () => {
  it('renders the label text', async () => {
    const { getByText } = await render(<Pill label="Owner" color="#7C3AED" bg="#f9f9f9" />);
    expect(getByText('Owner')).toBeTruthy();
  });

  it('renders with different labels', async () => {
    const { getByText } = await render(<Pill label="Tenant" color="#D97706" bg="#f9f9f9" />);
    expect(getByText('Tenant')).toBeTruthy();
  });
});
