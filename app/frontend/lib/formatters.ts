export function formatCredits(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace('$', '₢ '); // Use "₢" (Cruzeiro sign) as generic credit symbol
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}
