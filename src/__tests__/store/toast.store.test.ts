import { useToastStore } from '@/store/toast.store';

describe('useToastStore', () => {
  beforeEach(() => {
    useToastStore.setState({ message: null, type: 'error' });
  });

  it('starts with no message', () => {
    const state = useToastStore.getState();
    expect(state.message).toBeNull();
    expect(state.type).toBe('error');
  });

  it('shows an error toast', () => {
    useToastStore.getState().show('Something went wrong', 'error');
    const state = useToastStore.getState();
    expect(state.message).toBe('Something went wrong');
    expect(state.type).toBe('error');
  });

  it('shows a success toast', () => {
    useToastStore.getState().show('Done!', 'success');
    const state = useToastStore.getState();
    expect(state.message).toBe('Done!');
    expect(state.type).toBe('success');
  });

  it('defaults to error type when not specified', () => {
    useToastStore.getState().show('Oops');
    expect(useToastStore.getState().type).toBe('error');
  });

  it('hides the toast', () => {
    useToastStore.getState().show('Visible');
    useToastStore.getState().hide();
    expect(useToastStore.getState().message).toBeNull();
  });
});
