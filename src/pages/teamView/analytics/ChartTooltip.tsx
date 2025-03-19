import React from 'react';
import { TooltipProps } from 'recharts';
import { formatTooltipDate } from './chartHelpers';
import styles from './AnalyticsPage/AnalyticsPage.module.scss';

type ValueType = number | string | Array<number | string>;
type NameType = string;

type ChartTooltipProps = Omit<
  TooltipProps<ValueType, NameType>,
  'formatter'
> & {
  periodType: 'daily' | 'weekly' | 'monthly';
  valueFormatter?: (value: ValueType) => string;
};

export const ChartTooltip = ({
  active,
  payload,
  label,
  periodType,
  valueFormatter = (value) => `${value}`,
}: ChartTooltipProps) => {
  if (active && payload && payload.length) {
    const dateLabel = formatTooltipDate(label || '', periodType);

    return (
      <div className={styles.customTooltip}>
        <div className={styles.tooltipDate}>{dateLabel}</div>
        {payload.map((entry) => (
          <div
            key={entry.name}
            className={styles.tooltipItem}
            style={{ color: entry.color }}
          >
            {entry.name}: {valueFormatter(entry.value || '')}
          </div>
        ))}
      </div>
    );
  }
  return null;
};
