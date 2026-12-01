import { formatDate, getInitial } from '@/utils/scan.utils';

describe('formatDate', () => {
  it('formats a valid ISO date', () => {
    const result = formatDate('2026-09-09T10:43:36.000Z');
    expect(result).toMatch(/09 Sep 2026/);
  });

  it('returns dash for null input', () => {
    expect(formatDate(null)).toBe('—');
  });

  it('returns dash for empty string', () => {
    expect(formatDate('')).toBe('—');
  });

  it('returns dash for invalid date string', () => {
    expect(formatDate('not-a-date')).toBe('—');
  });

  it('pads single-digit days', () => {
    const result = formatDate('2026-01-05T00:00:00.000Z');
    expect(result).toMatch(/^05/);
  });
});

describe('getInitial', () => {
  it('returns uppercase first letter', () => {
    expect(getInitial('Ahmed')).toBe('A');
  });

  it('handles lowercase input', () => {
    expect(getInitial('sara')).toBe('S');
  });

  it('trims whitespace', () => {
    expect(getInitial('  Mohamed')).toBe('M');
  });

  it('returns ? for empty string', () => {
    expect(getInitial('')).toBe('?');
  });

  it('returns ? for whitespace-only string', () => {
    expect(getInitial('   ')).toBe('?');
  });

  it('handles Arabic names', () => {
    const result = getInitial('احمد');
    expect(result).toBe('ا');
  });
});
