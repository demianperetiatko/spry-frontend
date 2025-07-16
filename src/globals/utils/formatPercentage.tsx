export const formatPercentage = (value?: number): string => {
  if (value === undefined || value === null) return '-';
  return `${Math.round(value)}%`;
};
