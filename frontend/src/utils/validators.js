export function isRequired(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  return true;
}

export function isValidEmail(email) {
  if (!isRequired(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function isValidPhone(phone) {
  if (!isRequired(phone)) return false;
  const digits = String(phone).replace(/[\s\-()+]/g, '');
  return /^\d{7,15}$/.test(digits);
}

export function isPositiveNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) && num > 0;
}

export function isNonNegativeNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) && num >= 0;
}

export function isValidRating(rating) {
  const num = Number(rating);
  return Number.isInteger(num) && num >= 1 && num <= 5;
}

/**
 * Runs a field->validator map and returns an errors object keyed by field name.
 * Each validator returns an error string or empty/null if valid.
 */
export function validateForm(values, rules) {
  const errors = {};
  for (const [field, validator] of Object.entries(rules)) {
    const message = validator(values?.[field], values);
    if (message) {
      errors[field] = message;
    }
  }
  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}
