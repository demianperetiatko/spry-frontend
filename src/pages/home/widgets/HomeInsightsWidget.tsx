import React from 'react';
import classNames from 'classnames';
import { RiArrowRightLine } from '@remixicon/react';
import { Button } from 'components/ui/button';
import { KPICard } from 'components/features';
import styles from '../HomePage.module.scss';
import { useContent } from 'globals/hooks/useContent';

type HomeInsightsWidgetProps = {
  isFetching: boolean;
  data: any[];
  onMoreClick: () => void;
};

export const HomeInsightsWidget = ({
  isFetching,
  data,
  onMoreClick,
}: HomeInsightsWidgetProps) => {
  const { getContent } = useContent();

  return (
    <div className={styles.homeCard}>
      <div className={classNames(styles.homeCardHeader, styles.insightsHeader)}>
        <h4>{getContent('home.insights.title')}</h4>
        <Button
          variant="tertiary"
          size="small"
          onClick={onMoreClick}
          className={styles.moreButton}
        >
          {getContent('home.insights.moreBtn')}
          <RiArrowRightLine size={14} />
        </Button>
      </div>
      <div className={styles.kpiGrid}>
        {isFetching
          ? Array(3)
              .fill({})
              .map((_, index) => (
                <KPICard
                  key={`skeleton-${index}`}
                  isLoading={true}
                  className={styles.kpiCard}
                  skeletonClassName={styles.kpiCardSkeleton}
                />
              ))
          : data?.map((stat: any) => (
              <KPICard
                key={stat.key}
                title={stat.title}
                keyValue={stat.key}
                value={stat.value}
                typeValue={stat.type_value}
                change={stat.change}
                isLoading={false}
                isPositive={stat.positive}
                className={styles.kpiCard}
              />
            ))}
      </div>
    </div>
  );
};
