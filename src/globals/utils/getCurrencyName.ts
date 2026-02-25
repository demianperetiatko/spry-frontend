export const getCurrencyName = (currencyName: string | undefined) => {
  switch (currencyName) {
    case 'USD':
      return 'US Dollars';
    case 'EUR':
      return 'Euro';
    default:
      return currencyName;
  }
};
