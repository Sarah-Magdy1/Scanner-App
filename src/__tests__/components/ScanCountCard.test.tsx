import { render } from '@testing-library/react-native';

import { ScanCountCard } from '@/components/scan/ScanCountCard';

describe('ScanCountCard', () => {
  it('renders the label', async () => {
    const { getByText } = await render(<ScanCountCard count={3} />);
    expect(getByText('NUMBER OF SCANS')).toBeTruthy();
  });

  it('renders correct number of badges', async () => {
    const { getByText } = await render(<ScanCountCard count={3} />);
    expect(getByText('1')).toBeTruthy();
    expect(getByText('2')).toBeTruthy();
    expect(getByText('3')).toBeTruthy();
  });

  it('caps badges at 6', async () => {
    const { getByText, queryByText } = await render(<ScanCountCard count={10} />);
    expect(getByText('6')).toBeTruthy();
    expect(queryByText('7')).toBeNull();
  });

  it('renders zero badges when count is 0', async () => {
    const { queryByText } = await render(<ScanCountCard count={0} />);
    expect(queryByText('1')).toBeNull();
  });
});
