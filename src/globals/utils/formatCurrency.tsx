export function formatCurrency(value: number, currency?: string): string {
  const symbolToCode: Record<string, string> = {
    USD: '$',
    EUR: '€',
  };

  const currencySymbol = symbolToCode[currency] || '$';
  const rounded = Math.round(value);
  const formatted = rounded.toLocaleString('en-US').replace(/,/g, ' ');

  return `${currencySymbol} ${formatted}`;
}
