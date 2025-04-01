export const formatCurrency = (value?: number, currencySign = '$'): string => {
  if (value === undefined || value === null) return '-';
  return `${currencySign}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
