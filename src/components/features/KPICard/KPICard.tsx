import React from 'react';
import classNames from 'classnames';
import TrendValue from 'components/TrendValue/TrendValue';
import styles from './KPICard.module.scss';

type KPICardProps = {
  title?: string;
  value?: string;
  change?: string;
  className?: string;
  isLoading?: boolean;
  isPositive?: boolean;
  positiveClassName?: string;
  negativeClassName?: string;
  skeletonClassName?: string;
  customValue?: React.ReactNode;
};

const KPICard = ({
  title,
  value,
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
            <div className={classNames(styles.kpiCardValue)}>{value}</div>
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
