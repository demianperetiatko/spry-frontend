import React from 'react';
import classNames from 'classnames';
import styles from './ChartLegend.module.scss';

export type ChartLegendItem = {
  label: string;
  color: string;
  borderColor?: string;
};

type ChartLegendProps = {
  items: ChartLegendItem[];
  className?: string;
};

export const ChartLegend = ({ items, className }: ChartLegendProps) => {
  return (
    <div className={classNames(styles.chartLegend, className)}>
      {items.map((item, index) => (
        <div key={index} className={styles.legendItem}>
          <div
            className={`${styles.legendDot}`}
            style={{
              backgroundColor: item.borderColor ? 'transparent' : item.color,
              ...(item.borderColor && {
                backgroundColor: item.color,
                border: `2px solid ${item.borderColor}`,
              }),
            }}
          />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
};
