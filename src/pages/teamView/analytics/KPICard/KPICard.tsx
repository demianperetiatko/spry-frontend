import React from 'react';
import styles from './KPICard.module.scss';

type KPICardProps = {
  title: string;
  value: string;
  change?: string;
};

export function KPICard({ title, value, change }: KPICardProps) {
  return (
    <div className={styles.kpiCard}>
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
