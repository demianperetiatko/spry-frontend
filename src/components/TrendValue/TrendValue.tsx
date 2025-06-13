import React from 'react';
import { RiArrowRightUpLine, RiArrowRightDownLine } from '@remixicon/react';
import classNames from 'classnames';
import styles from './TrendValue.module.scss';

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

  return (
    <div
      className={classNames('trendValue', styles.trendValue, className, {
        [negativeClassName || styles.negative]: !isPositive,
        [positiveClassName || styles.positive]: isPositive,
      })}
    >
      <span className={styles.arrow}>{arrow}</span>
      {formattedChange}
    </div>
  );
}

export default TrendValue;
