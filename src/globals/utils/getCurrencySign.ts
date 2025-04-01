import { currencyOptions } from 'globals/constants/currency';

export const getCurrencySign = (currency?: string) => {
  return (
    currencyOptions.find((option) => option.value === currency)?.sign ?? ''
  );
};
