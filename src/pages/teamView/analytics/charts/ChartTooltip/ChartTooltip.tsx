import React from 'react';
import { TooltipProps } from 'recharts';
import styles from './ChartTooltip.module.scss';

type ValueType = number | string | Array<number | string>;
type NameType = string;

export type ChartTooltipPayload = {
  value?: number;
  name?: string;
  dataKey?: string;
  type?: string;
  formatter?: (value: ValueType) => string;
};

type ChartTooltipProps = Omit<
  TooltipProps<ValueType, NameType>,
  'formatter'
> & {
  header?: string;
  total?: string;
  payload?: ChartTooltipPayload[];
};

export const ChartTooltip = ({
  active,
  payload,
  header,
  total,
}: ChartTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className={styles.customTooltip}>
        {header && <div className={styles.tooltipHeader}>{header}</div>}
        <div className={styles.tooltipItems}>
          {total && (
            <div key="total" className={styles.tooltipItem}>
              <div className={styles.tooltipItemLegend}>
                <span>Total</span>
              </div>
              <div className={styles.tooltipItemValue}>{total}</div>
            </div>
          )}
          {payload.map((entry) => (
            <div key={entry.name} className={styles.tooltipItem}>
              <div className={styles.tooltipItemLegend}>
                <div
                  className={styles.tooltipItemLegendDot}
                  style={{
                    backgroundColor: entry.color,
                    border: `${entry.stroke ? `2px solid ${entry.stroke}` : 'none'}`,
                  }}
                />
                <span>{entry.name}</span>
              </div>
              <div className={styles.tooltipItemValue}>
                {entry.formatter ? entry.formatter(entry.value) : entry.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};
