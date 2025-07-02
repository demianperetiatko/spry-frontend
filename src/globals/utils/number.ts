export const toDecimal = (num: number) => {
  if (typeof num !== 'number' || isNaN(num)) {
    return '0';
  }

  return num.toFixed(2).replace(/\.?0+$/, '');
};

export const toInt = (num: number): number => {
  if (typeof num !== 'number' || isNaN(num)) {
    return 0;
  }

  return Math.round(num);
};
