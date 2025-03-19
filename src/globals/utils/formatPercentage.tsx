export const formatPercentage = (value?: number, precision = 0): string => {
  if (value === undefined || value === null) return '-';
  return `${(value * 100).toFixed(precision)}%`;
};
