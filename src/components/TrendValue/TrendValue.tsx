import React from 'react';
import { RiArrowRightUpLine, RiArrowRightDownLine } from '@remixicon/react';
import classNames from 'classnames';
import styles from './TrendValue.module.scss';

type TrendValueProps = {
  change?: string;
  isTreatedAsPositive?: boolean;
  arrowSize?: number;
  className?: string;
  positiveClassName?: string;
  negativeClassName?: string;
};

function TrendValue({
  change,
  isTreatedAsPositive = true,
  arrowSize = 16,
  className,
  positiveClassName,
  negativeClassName,
}: TrendValueProps) {
  if (!change) return null;

  const hasNegativeValue = change.includes('-');
  const arrow = hasNegativeValue ? (
    <RiArrowRightDownLine size={arrowSize} />
  ) : (
    <RiArrowRightUpLine size={arrowSize} />
  );

  const formattedChange = change.replace('+', '').replace('-', '') || '';

  const isChangePositive = isTreatedAsPositive
    ? !hasNegativeValue
    : hasNegativeValue;
  const isChangeNegative = isTreatedAsPositive
    ? hasNegativeValue
    : !hasNegativeValue;

  return (
    <div
      className={classNames('trendValue', styles.trendValue, className, {
        [negativeClassName || styles.negative]: isChangeNegative,
        [positiveClassName || styles.positive]: isChangePositive,
      })}
    >
      <span className={styles.arrow}>{arrow}</span>
      {formattedChange}
    </div>
  );
}

export default TrendValue;
