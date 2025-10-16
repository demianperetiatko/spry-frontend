import { SelectOptionProps } from 'components/forms';
import {
  format,
  parseISO,
  startOfWeek,
  endOfWeek,
  isSameDay,
  isSameMonth,
  isSameWeek,
} from 'date-fns';

export type PeriodType = 'daily' | 'weekly' | 'monthly';

export type PeriodOption = SelectOptionProps<PeriodType>;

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
  const monday = startOfWeek(date, { weekStartsOn: 1 });
  return format(monday, 'yyyy-MM-dd');
};

export const groupDataByPeriod = <
  T extends { date: string; [key: string]: any },
>(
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
    if (!item.date) return;

    const date = parseISO(item.date);
    if (isNaN(date.getTime())) return;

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

      [...aggregateFields, ...averageFields].forEach((field) => {
        newItem[field] = 0;
      });

      grouped[periodKey] = newItem;
    }

    const current = grouped[periodKey];
    current.count += 1;

    [...aggregateFields, ...averageFields].forEach((field) => {
      const value = Number(item[field]) || 0;
      current[field] = Number(current[field]) + value;
    });
  });

  return Object.values(grouped)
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

export const formatChartDate = (
  dateStr: string,
  period: string,
  rangeStartDate?: string,
  rangeEndDate?: string,
): string => {
  if (!dateStr) {
    return '';
  }
  const date = parseISO(dateStr);
  switch (period) {
    case 'daily':
      return format(date, 'MMM d, yyyy');
    case 'weekly': {
      let weekStart = date;
      let weekEnd = endOfWeek(date, { weekStartsOn: 1 });

      if (rangeStartDate) {
        const rangeStart = parseISO(rangeStartDate);
        if (weekStart < rangeStart) {
          weekStart = rangeStart;
        }
      }
      if (rangeEndDate) {
        const rangeEnd = parseISO(rangeEndDate);
        if (weekEnd > rangeEnd) {
          weekEnd = rangeEnd;
        }
      }

      return `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d')}`;
    }
    case 'monthly':
      return format(date, 'MMM yyyy');
    default:
      return dateStr;
  }
};

export const isCurrentPeriod = (
  dateStr: string,
  periodType: PeriodType,
): boolean => {
  if (!dateStr) return false;

  const dataDate = parseISO(dateStr);
  if (isNaN(dataDate.getTime())) return false;

  const currentDate = new Date();

  switch (periodType) {
    case 'daily':
      return isSameDay(dataDate, currentDate);
    case 'weekly':
      return isSameWeek(dataDate, currentDate, { weekStartsOn: 1 });
    case 'monthly':
      return isSameMonth(dataDate, currentDate);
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

const MIN_TICKS = 4;
const MAX_TICKS = 8;

const TICK_STEPS = [
  0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 10, 15, 20, 25, 30, 40, 50, 100, 150, 200, 250,
  300, 400, 500,
];
const TICK_STEPS_PERCENTAGE = [5, 10, 20, 25, 30, 40, 50, 100];

const getTickStep = (
  maxValue: number,
  steps: number[],
): { tickStep: number; maxVisibleValue: number } => {
  for (let i = 0; i < steps.length; i++) {
    const tickStep = steps[i];
    const maxVisibleValue = Math.ceil(maxValue / tickStep) * tickStep;
    const tickCount = maxVisibleValue / tickStep + 1;

    if (tickCount >= MIN_TICKS && tickCount <= MAX_TICKS) {
      return { tickStep, maxVisibleValue };
    }
  }

  const fallbackStep = steps[0];
  return {
    tickStep: fallbackStep,
    maxVisibleValue: Math.ceil(maxValue / fallbackStep) * fallbackStep,
  };
};

const ensureMinTicks = (
  tickStep: number,
  maxVisibleValue: number,
  isPercentage: boolean = false,
): { tickStep: number; maxVisibleValue: number } => {
  const tickCount = maxVisibleValue / tickStep + 1;

  if (tickCount < MIN_TICKS) {
    return { tickStep, maxVisibleValue: tickStep * (MIN_TICKS - 1) };
  }

  if (maxVisibleValue <= 0) {
    const tickStep = isPercentage ? TICK_STEPS_PERCENTAGE[0] : TICK_STEPS[0];
    return {
      tickStep,
      maxVisibleValue: tickStep * (MIN_TICKS - 1),
    };
  }

  return { tickStep, maxVisibleValue };
};

export const getAxisConfig = (
  maxValue: number,
  isPercentage: boolean = false,
): { ticks: number[]; domain: [number, number] } => {
  let tickStep: number;
  let maxVisibleValue: number;

  if (maxValue <= 0) {
    tickStep = isPercentage ? TICK_STEPS_PERCENTAGE[0] : TICK_STEPS[0];
    maxVisibleValue = 0;
  } else {
    const result = getTickStep(
      maxValue,
      isPercentage ? TICK_STEPS_PERCENTAGE : TICK_STEPS,
    );
    tickStep = result.tickStep;
    maxVisibleValue = result.maxVisibleValue;
  }

  const resultWithMinTicks = ensureMinTicks(
    tickStep,
    maxVisibleValue,
    isPercentage,
  );
  tickStep = resultWithMinTicks.tickStep;
  maxVisibleValue = resultWithMinTicks.maxVisibleValue;

  const ticks: number[] = [];
  for (let i = 0; i <= maxVisibleValue; i += tickStep) {
    ticks.push(i);
  }

  return { ticks, domain: [0, maxVisibleValue] };
};

export const extendTicks = (
  config: { ticks: number[]; domain: [number, number] },
  targetTickCount: number,
): { ticks: number[]; domain: [number, number] } => {
  const ticksToAdd = targetTickCount - config.ticks.length;
  const tickStep =
    config.ticks.length > 1 ? config.ticks[1] - config.ticks[0] : 1;

  const newTicks = [...config.ticks];
  const lastTick = newTicks[newTicks.length - 1];

  for (let i = 1; i <= ticksToAdd; i++) {
    newTicks.push(lastTick + tickStep * i);
  }

  return {
    ticks: newTicks,
    domain: [0, newTicks[newTicks.length - 1]],
  };
};
