import React from 'react';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import styles from './ProductivityChart.module.scss';
import { ProductivityOverall } from '../ProductivityOverall/ProductivityOverall';
import { ProductivityDistribution } from '../ProductivityDistribution/ProductivityDistribution';
import Pill from 'components/Pill/Pill';
import { OrganizationProductivity } from 'globals/services/teamChartServiceTypes';
import ProductivityDistributionSceleton from '../ProductivityDistribution/ProductivityDistributionSceleton';

type ProductivityChartProps = {
  productivity?: OrganizationProductivity['productivity'];
  distribution?: OrganizationProductivity['data'];
  isLoading: boolean;
  title?: React.ReactNode;
  actions?: React.ReactNode;
  productivityDistributionCustomContent?: React.ReactNode;
};

export const ProductivityChart = ({
  productivity,
  distribution,
  isLoading = false,
  title = 'Productivity',
  actions,
  productivityDistributionCustomContent,
}: ProductivityChartProps) => {
  const deepWorkItem = productivity?.find((item) => item.key === 'deep_work');

  const renderDeepWorkPill = () => {
    if (!deepWorkItem?.value) {
      return (
        <Pill label={`No time for Deep work this period`} color={'error'} />
      );
    }
    if (deepWorkItem?.change === '+0%') {
      return null;
    }
    return (
      <Pill
        label={`${deepWorkItem?.change} of Deep work this period`}
        color={deepWorkItem?.positive ? 'success' : 'error'}
      />
    );
  };

  return (
    <ChartCard>
      <ChartHeader
        title={
          <div className={styles.headerContainer}>
            <span>{title}</span>
            {deepWorkItem && renderDeepWorkPill()}
          </div>
        }
        actions={actions}
      />

      <div className={styles.chartsContainer}>
        <div className={styles.overallChart}>
          <ProductivityOverall productivity={productivity} title={null} />
        </div>

        <div className={styles.distributionChart}>
          {isLoading ? (
            <ProductivityDistributionSceleton />
          ) : (
            <ProductivityDistribution
              distribution={distribution}
              customContent={productivityDistributionCustomContent}
            />
          )}
        </div>
      </div>
    </ChartCard>
  );
};
