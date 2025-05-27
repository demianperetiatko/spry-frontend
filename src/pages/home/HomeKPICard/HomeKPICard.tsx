import React from 'react';
import classNames from 'classnames';
import TrendValue from 'components/TrendValue/TrendValue';
import styles from './HomeKPICard.module.scss';

type HomeKPICardProps = {
  title?: string;
  value?: string;
  change?: string;
  className?: string;
  isLoading?: boolean;
  isTreatedAsPositive?: boolean;
};

export function HomeKPICard({
  title,
  value,
  change,
  className,
  isLoading = false,
  isTreatedAsPositive = true,
}: HomeKPICardProps) {
  if (isLoading) {
    return (
      <div className={classNames(styles.homeKpiCard, className)}>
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
    <div className={classNames(styles.homeKpiCard, className)}>
      <div className={styles.kpiCardTitle}>{title}</div>
      <div className={classNames(styles.kpiCardValueRow)}>
        <div className={classNames(styles.kpiCardValue)}>{value}</div>
        <TrendValue
          change={change}
          isTreatedAsPositive={isTreatedAsPositive}
          arrowSize={16}
        />
      </div>
    </div>
  );
}
