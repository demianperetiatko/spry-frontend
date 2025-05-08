import React, { ReactNode } from 'react';
import classNames from 'classnames';
import styles from './ChartHeader.module.scss';

type ChartHeaderProps = {
  title?: string | ReactNode;
  actions?: ReactNode;
  className?: string;
};

export const ChartHeader = ({
  title,
  actions,
  className,
}: ChartHeaderProps) => {
  return (
    <div className={classNames(styles.chartHeader, className)}>
      {title && <div className={styles.chartTitle}>{title}</div>}
      {actions && <div className={styles.chartActions}>{actions}</div>}
    </div>
  );
};
