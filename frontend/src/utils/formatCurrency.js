/**
 * Formats numeric price values cleanly for display.
 * @param {number|string|null|undefined} amount
 * @param {{ currency?: string, locale?: string }} options
 * @returns {string}
 */
export function formatCurrency(
  amount,
  { currency = 'USD', locale = 'en-US' } = {}
) {
  const numericAmount = Number(amount);
  if (amount === null || amount === undefined || amount === '' || Number.isNaN(numericAmount)) {
    return '—';
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: numericAmount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(numericAmount);
}
