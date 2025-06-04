import { toDecimal } from './number';

export const formatTimeAsMinutes = (minutes?: number): string => {
  if (minutes === undefined || minutes === null) return '-';

  if (minutes < 60) {
    return `${minutes}min`;
  } else {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0
      ? `${hours}h ${toDecimal(remainingMinutes)}min`
      : `${hours}h`;
  }
};
