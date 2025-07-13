import React from 'react';
import classNames from 'classnames';
import TrendValue from 'components/TrendValue/TrendValue';
import styles from './KPICard.module.scss';
import { formatTime } from 'globals/utils/formatTime.tsx';
import { formatPercentage } from 'globals/utils/formatPercentage.tsx';
import { formatCount } from 'globals/utils/formatCount.tsx';
import { formatCurrency } from 'globals/utils/formatCurrency';

type TypeValue = 'time' | 'percent' | 'count' | 'currency';

type KPICardProps = {
  title?: string;
  value?: number;
  typeValue?: TypeValue;
  change?: string;
  className?: string;
  isLoading?: boolean;
  isPositive?: boolean;
  positiveClassName?: string;
  negativeClassName?: string;
  skeletonClassName?: string;
  customValue?: React.ReactNode;
};

const formatValue = (value?: number, typeValue?: TypeValue): string => {
  if (value === undefined || value === null || isNaN(value)) return '';

  switch (typeValue) {
    case 'time':
      return formatTime(value);
    case 'percent':
      return formatPercentage(value);
    case 'count':
      return formatCount(value);
    case 'currency':
      return formatCurrency(value);
    default:
      return value.toString();
  }
};

const KPICard = ({
  title,
  value,
  typeValue,
  change,
  className,
  isLoading = false,
  isPositive = true,
  positiveClassName,
  negativeClassName,
  skeletonClassName,
  customValue,
}: KPICardProps) => {
  if (isLoading) {
    return (
      <div className={classNames(styles.kpiCard, className)}>
        <div
          className={classNames(
            styles.kpiCardTitle,
            styles.skeleton,
            skeletonClassName,
          )}
        ></div>
        <div className={styles.kpiCardValueRow}>
          <div
            className={classNames(
              styles.kpiCardValue,
              styles.skeleton,
              skeletonClassName,
            )}
          ></div>
          <div
            className={classNames(
              styles.kpiCardChange,
              styles.skeleton,
              skeletonClassName,
            )}
          ></div>
        </div>
      </div>
    );
  }

  return (
    <div className={classNames(styles.kpiCard, className)}>
      <div className={styles.kpiCardTitle}>{title}</div>
      <div className={classNames(styles.kpiCardValueRow)}>
        {customValue ? (
          customValue
        ) : (
          <>
            <div className={classNames(styles.kpiCardValue)}>
              {formatValue(value, typeValue)}
            </div>
            <TrendValue
              change={change}
              isPositive={isPositive}
              positiveClassName={positiveClassName}
              negativeClassName={negativeClassName}
              arrowSize={16}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default KPICard;
