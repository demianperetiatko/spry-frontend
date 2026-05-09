import React from 'react';
import { RiArrowRightUpLine, RiArrowRightDownLine } from '@remixicon/react';
import { cn } from 'globals/utils/cn';

type TrendValueProps = {
  change?: string;
  isPositive?: boolean;
  arrowSize?: number;
  className?: string;
  positiveClassName?: string;
  negativeClassName?: string;
};

function TrendValue({
  change,
  isPositive = true,
  arrowSize = 16,
  className,
  positiveClassName,
  negativeClassName,
}: TrendValueProps) {
  if (!change) return null;

  const arrow = change.startsWith('-') ? (
    <RiArrowRightDownLine size={arrowSize} />
  ) : (
    <RiArrowRightUpLine size={arrowSize} />
  );

  const formattedChange = change.replace('+', '').replace('-', '') || '';

  const getTrendClassName = () => {
    if (Number(formattedChange.replace('%', '')) === 0) {
      return 'text-neutral-50/70';
    }
    if (isPositive) {
      return positiveClassName || 'text-green-60';
    }
    return negativeClassName || 'text-red-50';
  };

  return (
    <div
      className={cn(
        'flex items-center gap-0.5 pl-0.5 pr-1 rounded font-medium! t-body2',
        className,
        getTrendClassName(),
      )}
    >
      <span className="flex">{arrow}</span>
      {formattedChange}
    </div>
  );
}

export default TrendValue;
