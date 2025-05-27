import React from 'react';
import styles from './KPICard.module.scss';
import classNames from 'classnames';
import { RiArrowRightUpLine, RiArrowRightDownLine } from '@remixicon/react';

type KPICardProps = {
  title?: string;
  value?: string;
  change?: string;
  className?: string;
  isLoading?: boolean;
  isTreatedAsPositive?: boolean;
};

export function KPICard({
  title,
  value,
  change,
  className,
  isLoading = false,
  isTreatedAsPositive = true,
}: KPICardProps) {
  if (isLoading) {
    return (
      <div className={classNames(styles.kpiCard, className)}>
        <div
          className={classNames(
            'kpiSkeleton',
            styles.kpiCardTitle,
            styles.skeleton,
          )}
        ></div>
        <div className={styles.kpiCardValueRow}>
          <div
            className={classNames(
              'kpiSkeleton',
              styles.kpiCardValue,
              styles.skeleton,
            )}
          ></div>
          <div
            className={classNames(
              'kpiSkeleton',
              styles.kpiCardChange,
              styles.skeleton,
            )}
          ></div>
        </div>
      </div>
    );
  }

  const hasNegativeValue = change?.includes('-');
  const arrow = hasNegativeValue ? (
    <RiArrowRightDownLine size={14} />
  ) : (
    <RiArrowRightUpLine size={14} />
  );

  const formattedChange = change?.replace('+', '').replace('-', '') || '';

  const isChangePositive = isTreatedAsPositive
    ? !hasNegativeValue
    : hasNegativeValue;
  const isChangeNegative = isTreatedAsPositive
    ? hasNegativeValue
    : !hasNegativeValue;

  return (
    <div className={classNames(styles.kpiCard, className)}>
      <div className={styles.kpiCardTitle}>{title}</div>
      <div className={classNames('kpiValueRow', styles.kpiCardValueRow)}>
        <div className={classNames('kpiValue', styles.kpiCardValue)}>
          {value}
        </div>
        {change && (
          <div
            className={classNames('kpiChange', styles.kpiCardChange, {
              [styles.negative]: isChangeNegative,
              [styles.positive]: isChangePositive,
              negative: isChangeNegative,
              positive: isChangePositive,
            })}
          >
            <span className={styles.arrow}>{arrow}</span>
            {formattedChange}
          </div>
        )}
      </div>
    </div>
  );
}
