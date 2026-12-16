import { describe, expect, it } from 'vitest';
import { formatVinForDisplay, isValidVin, normalizeVin, validateVin } from './vin';

describe('normalizeVin', () => {
  it('uppercases and strips spaces and hyphens', () => {
    expect(normalizeVin(' 1hgcm8-26 33a004352 ')).toBe('1HGCM82633A004352');
  });
});

describe('validateVin', () => {
  it('rejects empty input', () => {
    const result = validateVin('   ');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Entrez un numéro de châssis (VIN).');
  });

  it('rejects forbidden letters I, O and Q', () => {
    for (const letter of ['I', 'O', 'Q']) {
      const result = validateVin(`1HGCM82633A00435${letter}`);
      expect(result.valid).toBe(false);
      if (!result.valid) expect(result.error).toContain('I, O ni Q');
    }
  });

  it('rejects special characters', () => {
    const result = validateVin('1HGCM82633A00435@');
    expect(result.valid).toBe(false);
    if (!result.valid) expect(result.error).toContain('lettres et des chiffres');
  });

  it('rejects wrong lengths and reports the current count', () => {
    const short = validateVin('1HGCM82633A00435');
    expect(short.valid).toBe(false);
    if (!short.valid) expect(short.error).toContain('16');

    const long = validateVin('1HGCM82633A0043529');
    expect(long.valid).toBe(false);
    if (!long.valid) expect(long.error).toContain('18');
  });

  it('accepts a valid VIN pasted in lowercase with spaces', () => {
    const result = validateVin('1hgcm8 2633a 004352');
    expect(result).toEqual({ valid: true, normalized: '1HGCM82633A004352', error: null });
  });

  it('isValidVin mirrors validateVin', () => {
    expect(isValidVin('1HGCM82633A004352')).toBe(true);
    expect(isValidVin('nope')).toBe(false);
  });
});

describe('formatVinForDisplay', () => {
  it('returns the normalized VIN', () => {
    expect(formatVinForDisplay(' 1hgcm82633a004352 ')).toBe('1HGCM82633A004352');
  });
});
