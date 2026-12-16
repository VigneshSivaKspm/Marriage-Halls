/**
 * Format Indian Rupee values consistently using Indian numbering system (e.g. ₹2,75,000)
 */
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '—';
  return inrFormatter.format(amount);
}

export function formatNumberIN(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—';
  return new Intl.NumberFormat('en-IN').format(value);
}
