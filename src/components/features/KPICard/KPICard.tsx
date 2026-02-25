import React from 'react';
import classNames from 'classnames';
import TrendValue from 'components/TrendValue/TrendValue';
import styles from './KPICard.module.scss';
import { formatTime } from 'globals/utils/formatTime';
import { formatPercentage } from 'globals/utils/formatPercentage';
import { formatCount } from 'globals/utils/formatCount';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { Button } from 'components/forms';
import { RiArrowRightLine } from '@remixicon/react';
import { useContent } from '../../../globals/hooks/useContent';
import { RiInformationLine } from '@remixicon/react';
import TooltipWrapper from '../../Tooltip/Tooltip';
type TypeValue = 'time' | 'percent' | 'count' | 'currency';

type KPICardProps = {
  title?: string;
  value?: number;
  keyValue?: string;
  typeValue?: TypeValue;
  currency?: string;
  change?: string;
  className?: string;
  isLoading?: boolean;
  isPositive?: boolean;
  positiveClassName?: string;
  negativeClassName?: string;
  skeletonClassName?: string;
  tooltipPlacement?: string;
};

const formatValue = (
  value?: number,
  typeValue?: TypeValue,
  currency?: string,
): React.ReactNode => {
  if (value === undefined || value === null || isNaN(value)) {
    if (typeValue === 'currency') {
      return (
        <Button
          size="small"
          variant="secondary"
          onClick={() => {
            window.location.href = '/settings/meetings-costs';
          }}
        >
          Set up cost
          <RiArrowRightLine size={14} />
        </Button>
      );
    }
    return '';
  }

  switch (typeValue) {
    case 'time':
      return formatTime(+value);
    case 'percent':
      return formatPercentage(value);
    case 'count':
      return formatCount(value);
    case 'currency':
      return formatCurrency(value, currency);
    default:
      return value.toString();
  }
};

const KPICard = ({
  title,
  value,
  keyValue,
  typeValue,
  change,
  currency,
  className,
  isLoading = false,
  isPositive = true,
  positiveClassName,
  negativeClassName,
  skeletonClassName,
  tooltipPlacement = 'top',
}: KPICardProps) => {
  const { getContent } = useContent();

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
      <div className={styles.kpiCardTitle}>
        <div>{title}</div>
        <div className={styles.kpiCardTooltip}>
          <TooltipWrapper
            trigger={'hover'}
            placement={tooltipPlacement}
            overlay={getContent(`analytics.tooltips.${keyValue as never}`)}
          >
            <RiInformationLine size={20} />
          </TooltipWrapper>
        </div>
      </div>
      <div className={classNames(styles.kpiCardValueRow)}>
        <div className={classNames(styles.kpiCardValue)}>
          {formatValue(value, typeValue, currency)}
        </div>
        {change && (
          <TrendValue
            change={change}
            isPositive={isPositive}
            positiveClassName={positiveClassName}
            negativeClassName={negativeClassName}
            arrowSize={16}
          />
        )}
      </div>
    </div>
  );
};

export default KPICard;
