export const capitalizeFromSnakeCase = (str: string) =>
  str
    .replace('_', ' ')
    .replace(/\b\w/g, (firstChar) => firstChar.toUpperCase());
