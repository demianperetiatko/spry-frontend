import React from 'react';
import classNames from 'classnames';
import styles from './ChartLegend.module.scss';
import { useContent } from '../../globals/hooks/useContent';
import TooltipWrapper from '../Tooltip/Tooltip';
import { RiInformationLine } from '@remixicon/react';

export type ChartLegendItem = {
  label: string;
  color: string;
  key?: string;
  borderColor?: string;
};

type ChartLegendProps = {
  items: ChartLegendItem[];
  className?: string;
};

export const ChartLegend = ({ items, className }: ChartLegendProps) => {
  const { getContent } = useContent();

  return (
    <div className={classNames(styles.chartLegend, className)}>
      {items.map((item, index) => (
        <TooltipWrapper
          key={item.key}
          trigger={'hover'}
          overlay={getContent(`analytics.tooltips.${item.key as never}`)}
        >
          <div className={styles.legendItem}>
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
        </TooltipWrapper>
      ))}
    </div>
  );
};
