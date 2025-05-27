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
        <div className={classNames(styles.kpiCardTitle, styles.skeleton)}></div>
        <div className={styles.kpiCardValueRow}>
          <div
            className={classNames(styles.kpiCardValue, styles.skeleton)}
          ></div>
          <div
            className={classNames(styles.kpiCardChange, styles.skeleton)}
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

  return (
    <div className={classNames(styles.kpiCard, className)}>
      <div className={styles.kpiCardTitle}>{title}</div>
      <div className={styles.kpiCardValueRow}>
        <div className={styles.kpiCardValue}>{value}</div>
        {change && (
          <div
            className={classNames(styles.kpiCardChange, {
              [styles.negative]: isTreatedAsPositive
                ? hasNegativeValue
                : !hasNegativeValue,
              [styles.positive]: isTreatedAsPositive
                ? !hasNegativeValue
                : hasNegativeValue,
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
