export const EMAIL_HTML_PATTERN = '[^\\s@<>",;]+@[^\\s@<>",;]+\\.[^\\s@<>",;]{2,}';
export const PHONE_HTML_PATTERN = "\\+?[0-9][0-9\\s\\-\\(\\)]{6,22}";

const EMAIL_REGEX = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/;
const PHONE_CHARS_REGEX = /^\+?[\d\s\-()]+$/;

export function isValidEmailAddress(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > 160 || /[\r\n]/.test(trimmed)) {
    return false;
  }
  return EMAIL_REGEX.test(trimmed);
}

export function extractValidEmailAddress(value: string): string | undefined {
  const trimmed = value.trim();
  return isValidEmailAddress(trimmed) ? trimmed : undefined;
}

export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > 32 || /[\r\n]/.test(trimmed)) {
    return false;
  }
  if (!PHONE_CHARS_REGEX.test(trimmed)) {
    return false;
  }
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}
