import React from 'react';
import styles from './KPICard.module.scss';
import classNames from 'classnames';
type KPICardProps = {
  title: string;
  value: string;
  change?: string;
  className?: string;
};

export function KPICard({ title, value, change, className }: KPICardProps) {
  return (
    <div className={classNames(`${styles.kpiCard}`, className)}>
      <div className={styles.kpiCardTitle}>{title}</div>
      <div className={styles.kpiCardValueRow}>
        <div className={styles.kpiCardValue}>{value}</div>
        {change && (
          <div
            className={`${styles.kpiCardChange} ${
              change.includes('-') ? styles.negative : styles.positive
            }`}
          >
            {change}
          </div>
        )}
      </div>
    </div>
  );
}
