import React from 'react';
import { TooltipProps } from 'recharts';
import {
  Formatter,
  Payload,
} from 'recharts/types/component/DefaultTooltipContent';
import styles from './ChartTooltip.module.scss';
import { formatHours } from 'globals/utils/formatHours';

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
  // TODO: improve any type in the future
  payload?: any;
};

type ChartTooltipProps = TooltipProps<ValueType, NameType> & {
  header?: string;
  total?: string;
  payload?: ChartTooltipPayload[];
  showHoursColumn?: boolean;
};

export const ChartTooltip = ({
  active,
  payload,
  header,
  total,
  showHoursColumn = false,
}: ChartTooltipProps) => {
  if (active && payload && payload.length) {
    const formatValue = (entry: Payload<ValueType, string>, index: number) => {
      const raw = showHoursColumn ? entry.value?.[0] : entry.value;

      return entry.formatter
        ? entry.formatter(raw ?? 0, entry.name ?? '', entry, index, payload)
        : raw;
    };

    return (
      <div className={styles.customTooltip}>
        {header && <div className={styles.tooltipHeader}>{header}</div>}
        <div className={styles.tooltipItems}>
          {total && (
            <div key="total" className={styles.tooltipItem}>
              <div className={styles.tooltipItemLegend}>
                <span>Total</span>
              </div>
              {showHoursColumn ? (
                <>
                  <div className={styles.tooltipItemValue}>100%</div>
                  <div className={styles.tooltipItemValue}>{total}</div>
                </>
              ) : (
                <div className={styles.tooltipItemValue}>{total}</div>
              )}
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
                <div>{formatValue(entry, index)}</div>
                {showHoursColumn && <div>{formatHours(entry.value?.[1])}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};
