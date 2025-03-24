import { format, parseISO } from 'date-fns';
import { PeriodType } from 'globals/services/teamChartService';

export const periodOptions: {
  label: string;
  value: PeriodType;
}[] = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
];

export type GroupedDataItem = {
  date: string;
  [key: string]: string | number;
};

type GroupedItemWithCount = GroupedDataItem & { count: number };

export const getMondayOfWeek = (date: Date): string => {
  const result = new Date(date);
  const day = date.getDay();

  const daysToMonday = day === 0 ? 1 : 1 - day;

  result.setDate(date.getDate() + daysToMonday);

  return result.toISOString().split('T')[0];
};

export const groupDataByPeriod = <T extends { date: string }>(
  data: T[],
  period: 'daily' | 'weekly' | 'monthly',
  aggregateFields: string[],
  averageFields: string[] = [],
): GroupedDataItem[] => {
  if (!data || data.length === 0) {
    return [];
  }

  if (data[0] && 'groupedBy' in data[0] && data[0].groupedBy === period) {
    return data as GroupedDataItem[];
  }

  const grouped: Record<string, GroupedItemWithCount> = {};

  data.forEach((item) => {
    try {
      const date = parseISO(item.date);
      let periodKey = '';

      switch (period) {
        case 'daily':
          periodKey = format(date, 'yyyy-MM-dd');
          break;
        case 'weekly':
          periodKey = getMondayOfWeek(date);
          break;
        case 'monthly':
          periodKey = format(date, 'yyyy-MM');
          break;
        default:
          periodKey = item.date;
      }

      if (!grouped[periodKey]) {
        const newItem: GroupedItemWithCount = { date: periodKey, count: 0 };

        aggregateFields.forEach((field) => {
          newItem[field] = 0;
        });

        averageFields.forEach((field) => {
          newItem[field] = 0;
        });

        grouped[periodKey] = newItem;
      }

      const current = grouped[periodKey];

      aggregateFields.forEach((field) => {
        current[field] += item[field] || 0;
      });

      averageFields.forEach((field) => {
        current[field] += item[field] || 0;
      });

      current.count += 1;
    } catch (error) {
      console.error('Error grouping data:', error);
    }
  });

  return Array.from(Object.values(grouped))
    .map((item) => {
      if (item.count > 1) {
        averageFields.forEach((field) => {
          item[field] = (Number(item[field]) / item.count).toFixed(2);
        });
      }

      const { count, ...result } = item;
      return result;
    })
    .sort((a, b) => a.date.localeCompare(b.date));
};

export const formatChartDate = (dateStr: string, period: string): string => {
  if (!dateStr) {
    return '';
  }
  const date = parseISO(dateStr);
  switch (period) {
    case 'daily':
      return format(date, 'MMM d, yyyy');
    case 'weekly':
      const weekEnd = new Date(date);
      weekEnd.setDate(date.getDate() + 6);
      return `${format(date, 'MMM d')} - ${format(weekEnd, 'MMM d')}`;
    case 'monthly':
      return format(date, 'MMM yyyy');
    default:
      return dateStr;
  }
};

export const formatTooltipDate = (dateStr: string, period: string): string => {
  if (!dateStr) {
    return '';
  }
  const date = parseISO(dateStr);
  switch (period) {
    case 'daily':
      return format(date, 'MMM d, yyyy');
    case 'weekly':
      const weekEnd = new Date(date);
      weekEnd.setDate(date.getDate() + 6);
      return `${format(date, 'MMM d')} - ${format(weekEnd, 'MMM d, yyyy')}`;
    case 'monthly':
      return format(date, 'MMM yyyy');
    default:
      return dateStr;
  }
};

export const getCurrentISODate = (): string => {
  const date = new Date();
  return date.toISOString().split('T')[0];
};

export const isCurrentPeriod = (
  dateStr: string,
  periodType: PeriodType,
): boolean => {
  const currentDate = new Date();
  const dataDate = new Date(dateStr);
  const today = getCurrentISODate();

  switch (periodType) {
    case 'daily':
      return dateStr === today;
    case 'weekly':
      const mondayOfCurrentWeek = getMondayOfWeek(currentDate);
      return mondayOfCurrentWeek === dateStr;
    case 'monthly':
      return (
        dataDate.getFullYear() === currentDate.getFullYear() &&
        dataDate.getMonth() === currentDate.getMonth()
      );
    default:
      return false;
  }
};

export const getCurrentPeriodDate = (
  data: GroupedDataItem[],
  periodType: PeriodType,
): string | null => {
  if (!data || data.length === 0) return null;

  if (periodType === 'weekly') {
    const mondayOfCurrentWeek = getMondayOfWeek(new Date());
    const mondayItem = data.find((item) => item.date === mondayOfCurrentWeek);

    if (mondayItem) {
      return mondayItem.date;
    }
  }

  const currentPeriodItem = data.find((item) =>
    isCurrentPeriod(item.date, periodType),
  );

  return currentPeriodItem ? currentPeriodItem.date : null;
};
