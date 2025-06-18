import React from 'react';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import styles from './ProductivityChart.module.scss';
import { ProductivityOverall } from '../ProductivityOverall/ProductivityOverall';
import { ProductivityDistribution } from '../ProductivityDistribution/ProductivityDistribution';
import Pill from 'components/Pill/Pill';
import { OrganizationProductivity } from 'globals/services/teamChartServiceTypes';

type ProductivityChartProps = {
  productivity?: OrganizationProductivity['productivity'];
  distribution?: OrganizationProductivity['data'];
  title?: React.ReactNode;
  actions?: React.ReactNode;
};

export const ProductivityChart = ({
  productivity,
  distribution,
  title = 'Productivity',
  actions,
}: ProductivityChartProps) => {
  const deepWorkItem = productivity?.find((item) => item.key === 'deep_work');

  return (
    <ChartCard>
      <ChartHeader
        title={
          <div className={styles.headerContainer}>
            <span>{title}</span>
            {deepWorkItem && (
              <Pill
                label={`${deepWorkItem?.positive ? '+' : ''}${deepWorkItem?.change || '0%'} of Deep work this period`}
                color={deepWorkItem?.positive ? 'success' : 'error'}
              />
            )}
          </div>
        }
        actions={actions}
      />

      <div className={styles.chartsContainer}>
        <div className={styles.overallChart}>
          <ProductivityOverall productivity={productivity} title={null} />
        </div>

        <div className={styles.distributionChart}>
          <ProductivityDistribution distribution={distribution} />
        </div>
      </div>
    </ChartCard>
  );
};
