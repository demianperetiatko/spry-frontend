import { SelectOptionProps } from 'components/forms';
import {
  format,
  startOfWeek,
  startOfMonth,
  subDays,
  endOfWeek,
  endOfMonth,
} from 'date-fns';

export type DateRangeOption = SelectOptionProps<number | string>;

export const dateRangeOptions: {
  label?: string;
  options: SelectOptionProps<number | string>[];
}[] = [
  {
    options: [
      { label: 'Current week', value: 'current_week' },
      { label: 'Current month', value: 'current_month' },
    ],
  },
  {
    options: [
      { label: 'Last 7 days', value: 7 },
      { label: 'Last 14 days', value: 14 },
      { label: 'Last 30 days', value: 30 },
    ],
  },
  {
    options: [
      { label: 'Next 7 days', value: -7 },
      { label: 'Next 14 days', value: -14 },
      { label: 'Next 30 days', value: -30 },
    ],
  },
  {
    options: [{ label: 'Custom period', value: 'custom' }],
  },
];

export const getDateParams = (
  dateRange: { label: string; value: number | string },
  startDate?: Date | null,
  endDate?: Date | null,
) => {
  const today = new Date();

  switch (dateRange.value) {
    case 'custom':
      if (startDate && endDate) {
        return {
          start_date: format(startDate, 'yyyy-MM-dd'),
          end_date: format(endDate, 'yyyy-MM-dd'),
        };
      } else {
        return {
          start_date: format(today, 'yyyy-MM-dd'),
          end_date: format(today, 'yyyy-MM-dd'),
        };
      }

    case 'current_week':
      const weekStart = startOfWeek(today, { weekStartsOn: 1 });
      const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
      return {
        start_date: format(weekStart, 'yyyy-MM-dd'),
        end_date: format(weekEnd, 'yyyy-MM-dd'),
      };

    case 'current_month':
      const monthStart = startOfMonth(today);
      const monthEnd = endOfMonth(today);
      return {
        start_date: format(monthStart, 'yyyy-MM-dd'),
        end_date: format(monthEnd, 'yyyy-MM-dd'),
      };

    default:
      if (typeof dateRange.value === 'number') {
        const startDate =
          dateRange.value <= 0 ? today : subDays(today, dateRange.value);
        const endDate =
          dateRange.value <= 0 ? subDays(today, dateRange.value) : today;
        return {
          start_date: format(startDate, 'yyyy-MM-dd'),
          end_date: format(endDate, 'yyyy-MM-dd'),
        };
      }

      return {
        start_date: format(today, 'yyyy-MM-dd'),
        end_date: format(today, 'yyyy-MM-dd'),
      };
  }
};

export const formatDate = (date: Date | null) => {
  if (!date) return '';
  return format(date, 'MMM dd, yyyy');
};
