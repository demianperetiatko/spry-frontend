import { formatDate } from 'globals/utils/date';
import { SelectOption, OptionGroup } from './OverviewPage';

export const getCurrentMonthAbbreviation = (): string => {
  const now = new Date();
  return formatDate(now, 'MMM');
};

export const viewOptions: SelectOption[] = [
  { value: 'week', label: 'Weekly view' },
  { value: 'day', label: 'Daily view' },
];

export const PeriodOptionType = {
  CURRENT_MONTH: 'current_month',
  NEXT_30_DAYS: 'next_30_days',
  LAST_30_DAYS: 'last_30_days',
} as const;

export const periodOptions: OptionGroup[] = [
  {
    label: '',
    options: [
      { value: 'next_30_days', label: 'Next 30 days' },
      { value: 'last_30_days', label: 'Last 30 days' },
      {
        value: 'current_month',
        label: `Current month (${getCurrentMonthAbbreviation()})`,
      },
    ],
  },
  {
    label: '',
    options: [
      { value: 'custom', label: 'Custom', icon: 'RiCalendarEventLine' },
    ],
  },
];

export const memberOptionsBase: OptionGroup[] = [
  {
    label: '',
    options: [{ value: 'all', label: 'Whole team' }],
  },
];
