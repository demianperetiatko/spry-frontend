import { currencyOptions } from 'globals/constants/currency';

export const getCurrencySign = (currency: string | undefined) => {
  return currencyOptions.find((option) => option.value === currency)?.sign;
};
