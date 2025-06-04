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
  changePercentage?: OrganizationProductivity['change_percentage'];
  distribution?: OrganizationProductivity['data'];
  title?: React.ReactNode;
  actions?: React.ReactNode;
};

export const ProductivityChart = ({
  productivity,
  changePercentage,
  distribution,
  title = 'Productivity',
  actions,
}: ProductivityChartProps) => {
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
            productivity={productivity}
            changePercentage={changePercentage}
            title={null}
          />
        </div>

        <div className={styles.distributionChart}>
          <ProductivityDistribution distribution={distribution} />
        </div>
      </div>
    </ChartCard>
  );
};
