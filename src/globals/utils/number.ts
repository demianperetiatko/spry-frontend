export const toDecimal = (num: number) => {
  return num.toFixed(2).replace(/\.?0+$/, '');
};
