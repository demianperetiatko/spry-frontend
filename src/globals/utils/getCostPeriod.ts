export const getCostPeriod = (costPeriod: string | undefined) => {
  switch (costPeriod) {
    case 'hour':
      return 'Hour';
    case 'month':
      return 'Monthly';
    case 'year':
      return 'Yearly';
    default:
      return costPeriod;
  }
};
