type WeekCheckResult = 'This Week' | 'Next Week' | 'Other';

const getWeekStatus = (isoRange: string): WeekCheckResult => {
  const now = new Date();
  const startIso = isoRange.split('Z-')[0] + 'Z';
  const date = new Date(startIso);

  // Normalize to UTC midnight
  const toUtcMidnight = (d: Date) =>
    new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));

  const getStartOfWeek = (d: Date) => {
    const utc = toUtcMidnight(d);
    const day = utc.getUTCDay() || 7;
    utc.setUTCDate(utc.getUTCDate() - (day - 1));
    return utc;
  };

  const thisWeekStart = getStartOfWeek(now);
  const nextWeekStart = new Date(thisWeekStart);
  nextWeekStart.setUTCDate(nextWeekStart.getUTCDate() + 7);

  const weekAfterNextStart = new Date(nextWeekStart);
  weekAfterNextStart.setUTCDate(weekAfterNextStart.getUTCDate() + 7);

  const targetWeekStart = getStartOfWeek(date);

  if (targetWeekStart.getTime() === thisWeekStart.getTime()) {
    return 'This Week';
  }

  if (targetWeekStart.getTime() === nextWeekStart.getTime()) {
    return 'Next Week';
  }

  return 'Other';
};

export default getWeekStatus;
