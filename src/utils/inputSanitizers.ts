/**
 * Shared input sanitizers and format validators for RPAT-IOSS forms.
 * Prevents HTML `<input type="number">` scientific notation ('e', 'E', '+', '-'),
 * enforces strict digits-only year/code limits, and restricts BLGF PIN inputs
 * strictly to digits (0-9) and non-consecutive hyphens (-).
 */

/**
 * Allows only digits (0-9) and single non-consecutive hyphens (-) for BLGF PINs
 * e.g., "024-18-0012-005-22" or "024-18-0012-005-22-1001"
 */
export function sanitizePinInput(raw: string): string {
  return raw
    .replace(/[^0-9-]/g, '')
    .replace(/^-+/, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 24);
}

/**
 * Validates that a PIN contains at least 6 digits and only digits/hyphens
 * without leading or trailing hyphens.
 */
export function isValidPinFormat(pin: string): boolean {
  const trimmed = pin.trim();
  if (!/^\d+(-\d+)*$/.test(trimmed)) return false;
  return trimmed.replace(/-/g, '').length >= 6;
}

/**
 * Strictly digits-only (0-9) with optional maxLength (e.g. 4 for Years or BLGF segment codes).
 */
export function sanitizeDigitsOnly(raw: string, maxLength?: number): string {
  const digits = raw.replace(/\D/g, '');
  return typeof maxLength === 'number' ? digits.slice(0, maxLength) : digits;
}

/**
 * Strictly non-negative numeric input (blocks '-', '+', 'e', 'E', letters, and symbols).
 * Supports optional decimal places (up to 2 digits after '.') and optional max clamp.
 */
export function sanitizePositiveNumber(
  raw: string,
  options: { allowDecimal?: boolean; max?: number; maxDigits?: number } = {}
): string {
  const { allowDecimal = true, max, maxDigits = 12 } = options;

  if (!allowDecimal) {
    let digits = raw.replace(/\D/g, '').slice(0, maxDigits);
    if (digits !== '' && typeof max === 'number' && Number(digits) > max) {
      digits = String(max);
    }
    return digits;
  }

  // Keep only digits and first decimal point, max 2 decimal places
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const [intPartRaw, ...decParts] = cleaned.split('.');
  const intPart = intPartRaw.slice(0, maxDigits);
  let result =
    decParts.length > 0 ? `${intPart}.${decParts.join('').slice(0, 2)}` : intPart;

  if (result === '.') return '';
  if (result !== '' && typeof max === 'number' && Number(result) > max) {
    result = String(max);
  }
  return result;
}
