import { DateRangeOption } from 'pages/teamView/analytics/dateRangeHelpers';

const getDateType = (
  dateRange: DateRangeOption | null,
  startDate?: Date,
  endDate?: Date,
) => {
  const type = dateRange?.type;

  if (type === 'last') {
    return 'Past';
  }

  if (type === 'next' || type === 'current') {
    return 'Future';
  }

  if (type === 'custom' && startDate && endDate) {
    return getCustomDateType(startDate, endDate);
  }
};

const getCustomDateType = (startDate: Date, endDate: Date) => {
  const today = new Date();

  const day = today.getDay();
  const isoDay = day === 0 ? 7 : day;

  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - (isoDay - 1));

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const touchesPreviousWeeks = startDate < weekStart;

  if (touchesPreviousWeeks && endDate >= today) {
    return 'Combined';
  }

  if (startDate > today) {
    return 'Future';
  }

  if (endDate < today) {
    return 'Past';
  }

  return 'Combined';
};

export default getDateType;
