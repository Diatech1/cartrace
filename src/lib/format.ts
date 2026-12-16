const numberFormatter = new Intl.NumberFormat('fr-FR');

/** Format an amount as FCFA with French thousands separators and a non-breaking space. */
export function formatFCFA(amount: number): string {
  const rounded = Math.round(amount);
  const digits = numberFormatter.format(rounded).replace(/[\u202F\u00A0]/g, '\u00A0');
  return `${digits}\u00A0FCFA`;
}

export function formatNumber(value: number): string {
  return numberFormatter.format(Math.round(value)).replace(/[\u202F\u00A0]/g, '\u00A0');
}

export function toTitleCase(value: string): string {
  if (!value) return '';
  return value
    .toLowerCase()
    .replace(/(^|[\s-])(\p{L})/gu, (_match, prefix: string, letter: string) => prefix + letter.toUpperCase());
}

export function formatDisplacement(raw: string): string {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return raw;
  return `${parsed.toFixed(1).replace('.', ',')} L`;
}
