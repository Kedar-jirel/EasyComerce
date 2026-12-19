export function formatPrice(amount: number | string | undefined | null): string {
  const num = Number(amount ?? 0);
  if (Number.isNaN(num)) {
    return 'Rs. 0.00';
  }
  return `Rs. ${num.toLocaleString('en-NP', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
