import { SelectOptionProps } from 'components/forms';
import {
  format,
  startOfWeek,
  startOfMonth,
  subDays,
  addDays,
  endOfWeek,
  endOfMonth,
} from 'date-fns';

export type DateRangeOption = SelectOptionProps<number | string> & {
  type: 'last' | 'next' | 'current' | 'custom';
};

export const dateRangeOptions: {
  label?: string;
  options: DateRangeOption[];
}[] = [
  {
    options: [
      { label: 'Current week', value: 'current_week', type: 'current' },
      { label: 'Current month', value: 'current_month', type: 'current' },
    ],
  },
  {
    options: [
      { label: 'Last 7 days', value: 7, type: 'last' },
      { label: 'Last 14 days', value: 14, type: 'last' },
      { label: 'Last 30 days', value: 30, type: 'last' },
    ],
  },
  {
    options: [
      { label: 'Next 7 days', value: 7, type: 'next' },
      { label: 'Next 14 days', value: 14, type: 'next' },
      { label: 'Next 30 days', value: 30, type: 'next' },
    ],
  },
  {
    options: [{ label: 'Custom period', value: 'custom', type: 'custom' }],
  },
];

export const getDateParams = (
  dateRange: DateRangeOption,
  startDate?: Date | null,
  endDate?: Date | null,
) => {
  const today = new Date();

  switch (dateRange.type) {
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

    case 'current':
      if (dateRange.value === 'current_week') {
        const weekStart = startOfWeek(today, { weekStartsOn: 1 });
        const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
        return {
          start_date: format(weekStart, 'yyyy-MM-dd'),
          end_date: format(weekEnd, 'yyyy-MM-dd'),
        };
      } else if (dateRange.value === 'current_month') {
        const monthStart = startOfMonth(today);
        const monthEnd = endOfMonth(today);
        return {
          start_date: format(monthStart, 'yyyy-MM-dd'),
          end_date: format(monthEnd, 'yyyy-MM-dd'),
        };
      }
      break;

    case 'last':
      if (typeof dateRange.value === 'number') {
        const startDate = subDays(today, dateRange.value);
        const endDate = subDays(today, 1);
        return {
          start_date: format(startDate, 'yyyy-MM-dd'),
          end_date: format(endDate, 'yyyy-MM-dd'),
        };
      }
      break;

    case 'next':
      if (typeof dateRange.value === 'number') {
        const startDate = addDays(today, 1);
        const endDate = addDays(today, dateRange.value);
        return {
          start_date: format(startDate, 'yyyy-MM-dd'),
          end_date: format(endDate, 'yyyy-MM-dd'),
        };
      }
      break;

    default:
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
