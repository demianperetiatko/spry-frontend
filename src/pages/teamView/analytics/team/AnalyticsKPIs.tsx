import React, { useMemo } from 'react';
import { KPICard } from 'components/features';
import { TeamKPI } from 'globals/services/teamChartServiceTypes';
import styles from './AnalyticsPage.module.scss';
import classNames from 'classnames';

const SET_UP_COST_KPI = ['total_meetings_cost', 'avg_daily_meetings_cost'];

type AnalyticsKPIsProps = {
  data?: TeamKPI[];
  isFetching: boolean;
  hasFinanceView: boolean;
  currencyCode?: string;
  isSmall?: boolean;
  maxCards?: number;
};

export const AnalyticsKPIs = ({
  data,
  isFetching,
  hasFinanceView,
  currencyCode,
  isSmall = false,
  maxCards,
}: AnalyticsKPIsProps) => {
  const kpiForRole = useMemo(() => {
    if (!data) return [];
    if (!hasFinanceView) {
      return data.filter((kpi) => !SET_UP_COST_KPI.includes(kpi.key));
    }
    return data;
  }, [data, hasFinanceView]);

  const renderKPI = (kpi: TeamKPI, tooltipPlacement = 'top') => {
    return (
      <KPICard
        key={kpi.key}
        title={kpi.title}
        value={kpi.value}
        keyValue={kpi.key}
        typeValue={kpi.type_value}
        change={kpi.change}
        currency={currencyCode}
        isLoading={false}
        isPositive={kpi.positive}
        tooltipPlacement={tooltipPlacement}
      />
    );
  };

  const displayLimit = maxCards ?? (hasFinanceView ? 5 : 3);
  const skeletonCount = isSmall ? 2 : displayLimit;

  if (isFetching) {
    return (
      <div
        className={classNames(styles.kpiGrid, {
          [styles.additionalKpiGrid]: isSmall,
        })}
      >
        {Array(skeletonCount)
          .fill({})
          .map((_, index) => (
            <KPICard
              key={`skeleton-${index}`}
              title={isSmall ? '' : undefined}
              isLoading={true}
            />
          ))}
      </div>
    );
  }

  const itemsToRender = isSmall
    ? kpiForRole.slice(-2)
    : kpiForRole.slice(0, displayLimit);

  return (
    <div
      className={classNames(styles.kpiGrid, {
        [styles.additionalKpiGrid]: isSmall,
      })}
    >
      {itemsToRender.map((kpi, index, arr) => {
        const isLast = !isSmall && index === arr.length - 1;
        const tooltipPlacement = isLast ? 'topRight' : 'top';
        return renderKPI(kpi, tooltipPlacement);
      })}
    </div>
  );
};
