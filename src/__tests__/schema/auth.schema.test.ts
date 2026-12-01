import { signInSchema } from '@/schema/auth.schema';

describe('signInSchema', () => {
  it('accepts valid email and password', () => {
    const result = signInSchema.safeParse({
      email: 'admin@porto.ae',
      password: 'secret123',
    });
    expect(result.success).toBe(true);
  });

  it('rejects empty email', () => {
    const result = signInSchema.safeParse({ email: '', password: 'secret123' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid email format', () => {
    const result = signInSchema.safeParse({
      email: 'not-an-email',
      password: 'secret123',
    });
    expect(result.success).toBe(false);
  });

  it('rejects empty password', () => {
    const result = signInSchema.safeParse({
      email: 'admin@porto.ae',
      password: '',
    });
    expect(result.success).toBe(false);
  });

  it('rejects password shorter than 6 characters', () => {
    const result = signInSchema.safeParse({
      email: 'admin@porto.ae',
      password: '12345',
    });
    expect(result.success).toBe(false);
  });

  it('accepts password with exactly 6 characters', () => {
    const result = signInSchema.safeParse({
      email: 'admin@porto.ae',
      password: '123456',
    });
    expect(result.success).toBe(true);
  });
});
