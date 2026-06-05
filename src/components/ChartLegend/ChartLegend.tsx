import React from 'react';
import classNames from 'classnames';
import { useContent } from '../../globals/hooks/useContent';
import TooltipWrapper from '../Tooltip/Tooltip';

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
    <div className={classNames('flex items-center', className)}>
      {items.map((item) => (
        <TooltipWrapper
          key={item.key}
          trigger={'hover'}
          overlay={getContent(`analytics.tooltips.${item.key as never}`)}
        >
          <div className="flex items-center mr-6 last:mr-3 cursor-pointer t-body2">
            <div
              className="w-3 min-w-3 h-3 min-h-3 rounded-full mr-1.5"
              style={{
                backgroundColor: item.borderColor ? item.color : item.color,
                ...(item.borderColor && {
                  border: `2px solid ${item.borderColor}`,
                }),
              }}
            />
            <span className="text-neutral-70">{item.label}</span>
          </div>
        </TooltipWrapper>
      ))}
    </div>
  );
};
