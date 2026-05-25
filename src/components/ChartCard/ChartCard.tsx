import React, { ReactNode } from 'react';
import { cn } from 'globals/utils/cn';
// TODO: remove after testing
// import styles from './ChartCard.module.scss';

type ChartCardProps = {
  children: ReactNode;
  className?: string;
};

export const ChartCard = ({ children, className }: ChartCardProps) => {
  return (
    <div
      className={cn(
        'bg-neutral-0 rounded-lg border border-neutral-30',
        className,
      )}
    >
      {children}
    </div>
  );
};
