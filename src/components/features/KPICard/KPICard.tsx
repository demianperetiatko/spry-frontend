import React from 'react';
import TrendValue from 'components/TrendValue/TrendValue';
import { cn } from 'globals/utils/cn';
import { formatTime } from 'globals/utils/formatTime';
import { formatPercentage } from 'globals/utils/formatPercentage';
import { formatCount } from 'globals/utils/formatCount';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { Button } from 'components/forms';
import { RiArrowRightLine } from '@remixicon/react';
import { RiInformationLine } from '@remixicon/react';
import { useContent } from 'globals/hooks/useContent';
import TooltipWrapper from '../../Tooltip/Tooltip';

type TypeValue = 'time' | 'percent' | 'count' | 'currency';

type KPICardProps = {
  title?: string;
  value?: number;
  keyValue?: string;
  typeValue?: TypeValue;
  currency?: string;
  change?: string;
  className?: string;
  isLoading?: boolean;
  isPositive?: boolean;
  positiveClassName?: string;
  negativeClassName?: string;
  skeletonClassName?: string;
  tooltipPlacement?: string;
};

const formatValue = (
  value?: number,
  typeValue?: TypeValue,
  currency?: string,
): React.ReactNode => {
  if (value === undefined || value === null || isNaN(value)) {
    if (typeValue === 'currency') {
      return (
        <Button
          size="small"
          variant="secondary"
          onClick={() => {
            window.location.href = '/settings/meetings-costs';
          }}
        >
          Set up cost
          <RiArrowRightLine size={14} />
        </Button>
      );
    }
    return '';
  }

  switch (typeValue) {
    case 'time':
      return formatTime(+value);
    case 'percent':
      return formatPercentage(value);
    case 'count':
      return formatCount(value);
    case 'currency':
      return formatCurrency(value, currency);
    default:
      return value.toString();
  }
};

const KPICard = ({
  title,
  value,
  keyValue,
  typeValue,
  change,
  currency,
  className,
  isLoading = false,
  isPositive = true,
  positiveClassName,
  negativeClassName,
  skeletonClassName,
  tooltipPlacement = 'top',
}: KPICardProps) => {
  const { getContent } = useContent();

  if (isLoading) {
    return (
      <div
        className={cn(
          ' bg-neutral-0 rounded-[8px] px-4 py-3 flex-1 min-h-23 border border-neutral-30 flex flex-col justify-between',
          className,
        )}
      >
        <div
          className={cn(
            'w-[60%] h-4 shimmer-light rounded-lg',
            skeletonClassName,
          )}
        ></div>
        <div className="flex justify-start items-end gap-2">
          <div
            className={cn(
              'w-[40%] h-6 shimmer-light rounded-lg',
              skeletonClassName,
            )}
          ></div>
          <div
            className={cn(
              'w-[20%] h-5 shimmer-light rounded-lg',
              skeletonClassName,
            )}
          ></div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'group bg-neutral-0 rounded-[8px] px-4 py-3 flex-1 min-h-23 border border-neutral-30 flex flex-col justify-between hover:border-neutral-35 transition-colors',
        className,
      )}
    >
      <div className="flex items-start justify-between text-neutral-60 mb-4 t-body2">
        <div>{title}</div>
        <div className="flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <TooltipWrapper
            trigger={'hover'}
            placement={tooltipPlacement}
            overlay={getContent(`analytics.tooltips.${keyValue as never}`)}
          >
            <RiInformationLine size={20} />
          </TooltipWrapper>
        </div>
      </div>
      <div className="flex justify-start items-end gap-2">
        <div className="text-neutral-75 font-roboto text-[24px] font-medium leading-7 tracking-[0.015em] mb-0">
          {formatValue(value, typeValue, currency)}
        </div>
        {change && (
          <TrendValue
            change={change}
            isPositive={isPositive}
            positiveClassName={positiveClassName}
            negativeClassName={negativeClassName}
            arrowSize={16}
          />
        )}
      </div>
    </div>
  );
};

export default KPICard;
