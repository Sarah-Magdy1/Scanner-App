import { render, fireEvent } from '@testing-library/react-native';

import { AppAlert } from '@/components/common/AppAlert';

describe('AppAlert', () => {
  const defaultProps = {
    visible: true,
    title: 'Camera Access Needed',
    message: 'We need camera access to scan QR codes.',
    buttons: [
      { text: 'Cancel', style: 'cancel' as const, onPress: jest.fn() },
      { text: 'Grant Access', onPress: jest.fn() },
    ],
  };

  it('renders title and message', async () => {
    const { getByText } = await render(<AppAlert {...defaultProps} />);
    expect(getByText('Camera Access Needed')).toBeTruthy();
    expect(getByText('We need camera access to scan QR codes.')).toBeTruthy();
  });

  it('renders all buttons', async () => {
    const { getByText } = await render(<AppAlert {...defaultProps} />);
    expect(getByText('Cancel')).toBeTruthy();
    expect(getByText('Grant Access')).toBeTruthy();
  });

  it('calls button onPress when pressed', async () => {
    const onCancel = jest.fn();
    const onGrant = jest.fn();
    const { getByText } = await render(
      <AppAlert
        {...defaultProps}
        buttons={[
          { text: 'Cancel', style: 'cancel', onPress: onCancel },
          { text: 'Grant', onPress: onGrant },
        ]}
      />,
    );
    fireEvent.press(getByText('Cancel'));
    expect(onCancel).toHaveBeenCalledTimes(1);
    fireEvent.press(getByText('Grant'));
    expect(onGrant).toHaveBeenCalledTimes(1);
  });
});
