import { describe, expect, it } from 'vitest';
import { formatDisplacement, formatFCFA, formatNumber, toTitleCase } from './format';

describe('formatFCFA', () => {
  it('formats thousands with non-breaking spaces', () => {
    expect(formatFCFA(5000)).toBe('5\u00A0000\u00A0FCFA');
    expect(formatFCFA(25000)).toBe('25\u00A0000\u00A0FCFA');
  });

  it('handles zero and rounds decimals', () => {
    expect(formatFCFA(0)).toBe('0\u00A0FCFA');
    expect(formatFCFA(1234.6)).toBe('1\u00A0235\u00A0FCFA');
  });
});

describe('formatNumber', () => {
  it('groups digits in French style', () => {
    expect(formatNumber(84200)).toBe('84\u00A0200');
    expect(formatNumber(999)).toBe('999');
  });
});

describe('toTitleCase', () => {
  it('capitalizes words and hyphenated parts', () => {
    expect(toTitleCase('HONDA')).toBe('Honda');
    expect(toTitleCase('LAND CRUISER')).toBe('Land Cruiser');
    expect(toTitleCase('MERCEDES-BENZ')).toBe('Mercedes-Benz');
    expect(toTitleCase('')).toBe('');
  });
});

describe('formatDisplacement', () => {
  it('formats litres with a French decimal comma', () => {
    expect(formatDisplacement('2.998832712')).toBe('3,0 L');
    expect(formatDisplacement('1.8')).toBe('1,8 L');
  });

  it('returns the raw value when not numeric', () => {
    expect(formatDisplacement('abc')).toBe('abc');
    expect(formatDisplacement('0')).toBe('0');
  });
});
