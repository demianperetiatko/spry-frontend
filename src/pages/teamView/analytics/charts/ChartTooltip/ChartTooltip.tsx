import React from 'react';
import { TooltipProps } from 'recharts';
import { Formatter } from 'recharts/types/component/DefaultTooltipContent';
import styles from './ChartTooltip.module.scss';

type ValueType = number | string | Array<number | string>;
type NameType = string;

export type ChartTooltipPayload = {
  value: ValueType;
  name: NameType;
  dataKey?: string;
  type?: string;
  formatter?: Formatter<ValueType, NameType>;
  color?: string;
  stroke?: string;
};

type ChartTooltipProps = TooltipProps<ValueType, NameType> & {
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
          {payload.map((entry, index) => (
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
                {entry.formatter
                  ? entry.formatter(
                      entry.value ?? 0,
                      entry.name ?? '',
                      entry as any,
                      index,
                      payload as any,
                    )
                  : entry.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};
