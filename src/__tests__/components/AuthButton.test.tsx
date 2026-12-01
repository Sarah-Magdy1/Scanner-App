import { render, fireEvent } from '@testing-library/react-native';

import { AuthButton } from '@/components/auth/AuthButton';

describe('AuthButton', () => {
  it('renders the title', async () => {
    const { getByText } = await render(<AuthButton title="Sign In" onPress={() => {}} />);
    expect(getByText('Sign In')).toBeTruthy();
  });

  it('calls onPress when pressed', async () => {
    const onPress = jest.fn();
    const { getByText } = await render(<AuthButton title="Sign In" onPress={onPress} />);
    fireEvent.press(getByText('Sign In'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('shows loading indicator when isLoading', async () => {
    const { queryByText } = await render(<AuthButton title="Sign In" onPress={() => {}} isLoading />);
    expect(queryByText('Sign In')).toBeNull();
  });

  it('does not call onPress when disabled', async () => {
    const onPress = jest.fn();
    const { getByText } = await render(<AuthButton title="Sign In" onPress={onPress} disabled />);
    fireEvent.press(getByText('Sign In'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
