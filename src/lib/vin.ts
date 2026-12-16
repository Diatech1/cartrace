export const VIN_LENGTH = 17;

export type VinValidation =
  | { valid: true; normalized: string; error: null }
  | { valid: false; normalized: string; error: string };

/** Uppercase and strip spaces / hyphens pasted from documents. */
export function normalizeVin(input: string): string {
  return input.toUpperCase().replace(/[\s-]/g, '');
}

export function validateVin(input: string): VinValidation {
  const normalized = normalizeVin(input);

  if (!normalized) {
    return { valid: false, normalized, error: 'Entrez un numéro de châssis (VIN).' };
  }
  if (/[IOQ]/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Un VIN ne contient jamais les lettres I, O ni Q.',
    };
  }
  if (/[^A-Z0-9]/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Le VIN ne contient que des lettres et des chiffres.',
    };
  }
  if (normalized.length !== VIN_LENGTH) {
    return {
      valid: false,
      normalized,
      error: `Un VIN comporte exactement 17 caractères (actuellement ${normalized.length}).`,
    };
  }
  return { valid: true, normalized, error: null };
}

export function isValidVin(input: string): boolean {
  return validateVin(input).valid;
}

/** Human-friendly formatting of a raw VIN input without changing meaning. */
export function formatVinForDisplay(vin: string): string {
  return normalizeVin(vin);
}
