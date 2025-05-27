import React from 'react';
import styles from './KPICard.module.scss';
import classNames from 'classnames';
import TrendValue from 'components/TrendValue/TrendValue';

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

  return (
    <div className={classNames(styles.kpiCard, className)}>
      <div className={styles.kpiCardTitle}>{title}</div>
      <div className={styles.kpiCardValueRow}>
        <div className={styles.kpiCardValue}>{value}</div>
        <TrendValue
          change={change}
          isTreatedAsPositive={isTreatedAsPositive}
          className={classNames(styles.kpiCardChange)}
          positiveClassName={styles.kpiCardChangePositive}
          negativeClassName={styles.kpiCardChangeNegative}
          arrowSize={14}
        />
      </div>
    </div>
  );
}
