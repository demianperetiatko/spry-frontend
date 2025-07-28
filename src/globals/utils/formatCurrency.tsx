import { getCurrencySign } from './getCurrencySign.ts';

export function formatCurrency(value: number, currency?: string): string {
  const currencySymbol = getCurrencySign(currency);
  const rounded = Math.round(value);
  const formatted = rounded.toLocaleString('en-US').replace(/,/g, ' ');

  return `${currencySymbol} ${formatted}`;
}
