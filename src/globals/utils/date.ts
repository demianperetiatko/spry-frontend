import { format } from 'date-fns';

export const formatDate = (
  date?: Date | number | null,
  formatStr = 'yyyy-MM-dd',
): string => {
  return date ? format(date, formatStr) : '';
};
