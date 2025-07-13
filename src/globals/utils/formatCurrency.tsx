export function formatCurrency(
  value: number,
  currency: string = 'USD',
): string {
  const symbolToCode: Record<string, string> = {
    USD: '$',
    EUR: '€',
  };

  const currencySymbol = symbolToCode[currency] || currency;
  const rounded = Math.round(value);
  const formatted = rounded.toLocaleString('en-US').replace(/,/g, ' ');

  return `${currencySymbol} ${formatted}`;
}
