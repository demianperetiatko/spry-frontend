import React, { useState } from 'react';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import {
  Label,
  Select,
  SelectOptionProps,
  SelectSingleValue,
} from 'components/forms';
import styles from './ProductivityChart.module.scss';
import { TeamProductivity } from 'globals/services/teamChartServiceTypes';
import { ProductivityOverall } from '../ProductivityOverall/ProductivityOverall';
import { ProductivityDistribution } from '../ProductivityDistribution/ProductivityDistribution';
import Pill from 'components/Pill/Pill';

type SortValue = { sort_by: string; sort_order: string };

type SortOption = SelectOptionProps<SortValue>;

const sortOptions: SortOption[] = [
  {
    label: 'Most deep work',
    value: { sort_by: 'deep_work', sort_order: 'desc' },
  },
  {
    label: 'Least deep work',
    value: { sort_by: 'deep_work', sort_order: 'asc' },
  },
  {
    label: 'Most meetings time',
    value: { sort_by: 'meetings_time', sort_order: 'desc' },
  },
  {
    label: 'Least meetings time',
    value: { sort_by: 'meetings_time', sort_order: 'asc' },
  },
];

type ProductivityChartProps = {
  data?: TeamProductivity;
  title?: React.ReactNode;
  isLoading?: boolean;
};

export const ProductivityChart = ({
  data,
  title = 'Productivity',
  isLoading = false,
}: ProductivityChartProps) => {
  const [sortOption, setSortOption] = useState<SortOption>(sortOptions[0]);

  const changePercentage = data?.change_percentage;

  const handleSortChange = (newValue: SelectSingleValue<SortValue>) => {
    if (newValue) {
      setSortOption(newValue);
    }
  };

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
        actions={
          <div className={styles.sortContainer}>
            <Label text="Sort by:" size="large" />
            <Select<SortOption>
              options={sortOptions}
              value={sortOption}
              onChange={handleSortChange}
              menuPlacement="bottom"
              menuPosition="fixed"
              isSearchable={false}
            />
          </div>
        }
      />

      <div className={styles.chartsContainer}>
        <div className={styles.overallChart}>
          <ProductivityOverall data={data} title={null} isLoading={isLoading} />
        </div>

        <div className={styles.distributionChart}>
          <ProductivityDistribution
            data={data}
            isLoading={isLoading}
            sortBy={sortOption}
          />
        </div>
      </div>
    </ChartCard>
  );
};
