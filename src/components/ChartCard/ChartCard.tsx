import React, { ReactNode } from 'react';
import classNames from 'classnames';
import styles from './ChartCard.module.scss';

type ChartCardProps = {
  children: ReactNode;
  className?: string;
};

export const ChartCard = ({ children, className }: ChartCardProps) => {
  return (
    <div className={classNames(styles.chartCard, className)}>{children}</div>
  );
};
