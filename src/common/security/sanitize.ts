import validator from "validator";

/**
 * Sanitize String Input
 * 
 * Trims, strips low ASCII characters, blacklists unsafe characters, escapes HTML,
 * and optionally truncates to maximum length.
 * 
 * @param input - String input to sanitize
 * @param opts - Optional sanitization options (maxLen)
 * @returns Sanitized string
 */
export function sanitizeString(input: unknown, opts?: { maxLen?: number }) {
  if (typeof input !== "string") return "";
  let s = input.trim();
  s = validator.stripLow(s, true);
  s = validator.blacklist(s, "<>{}()");
  s = validator.escape(s);
  if (opts?.maxLen) s = s.slice(0, opts.maxLen);
  return s;
}

/**
 * Sanitize Discount Code Input
 * 
 * Trims, converts to uppercase, and validates format (3-32 alphanumeric chars, hyphen allowed).
 * 
 * @param input - Discount code input to sanitize
 * @returns Sanitized discount code string or empty string if invalid
 */
export function sanitizeCode(input: unknown) {
  // permit uppercase letters, digits, hyphen only
  const s = typeof input === "string" ? input.trim().toUpperCase() : "";
  return /^[A-Z0-9-]{3,32}$/.test(s) ? s : "";
}

/**
 * Convert to Positive Integer
 * 
 * Truncates to integer, clamps to specified range, and returns 0 if invalid.
 * 
 * @param n - Number input to convert
 * @param opts - Optional clamping options (min, max)
 * @returns Clamped positive integer or 0 if invalid
 */
export function toPositiveInt(n: unknown, { min = 0, max = 1_000_000 } = {}) {
  const num = typeof n === "number" ? n : Number(n);
  if (!Number.isFinite(num)) return 0;
  const i = Math.trunc(num);
  if (i < min) return min;
  if (i > max) return max;
  return i;
}

/**
 * Convert to Money (Decimal with 2 Digits)
 * 
 * Truncates to 2 decimal places, clamps to specified range, and returns 0 if invalid.
 * 
 * @param n - Number input to convert
 * @param opts - Optional clamping options (min, max)
 * @returns Clamped money value or 0 if invalid
 */
export function toMoney(n: unknown, { min = 0, max = 1_000_000 } = {}) {
  const num = typeof n === "number" ? n : Number(n);
  if (!Number.isFinite(num)) return 0;
  const clamped = Math.min(Math.max(num, min), max);
  return Math.round(clamped * 100) / 100;
}
