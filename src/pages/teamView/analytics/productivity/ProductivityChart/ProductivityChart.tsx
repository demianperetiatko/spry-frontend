import React from 'react';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import styles from './ProductivityChart.module.scss';
import { TeamProductivity } from 'globals/services/teamChartServiceTypes';
import { ProductivityOverall } from '../ProductivityOverall/ProductivityOverall';
import { ProductivityDistribution } from '../ProductivityDistribution/ProductivityDistribution';
import Pill from 'components/Pill/Pill';

type ProductivityChartProps = {
  data?: TeamProductivity;
  title?: React.ReactNode;
  actions?: React.ReactNode;
};

export const ProductivityChart = ({
  data,
  title = 'Productivity',
  actions,
}: ProductivityChartProps) => {
  const changePercentage = data?.change_percentage;

  return (
    <ChartCard>
      <ChartHeader
        title={
          <div className={styles.headerContainer}>
            <span>{title}</span>
            {changePercentage != null && (
              <Pill
                label={`${changePercentage > 0 ? '+' : ''}${changePercentage}% of Deep work this period`}
                color={changePercentage > 0 ? 'success' : 'error'}
              />
            )}
          </div>
        }
        actions={actions}
      />

      <div className={styles.chartsContainer}>
        <div className={styles.overallChart}>
          <ProductivityOverall
            productivity={data?.productivity}
            changePercentage={data?.change_percentage}
            title={null}
          />
        </div>

        <div className={styles.distributionChart}>
          <ProductivityDistribution distribution={data?.distribution} />
        </div>
      </div>
    </ChartCard>
  );
};
