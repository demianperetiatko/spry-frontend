import React from 'react';
import { RiArrowRightLine } from '@remixicon/react';
import { Button } from 'components/ui/button';
import { KPICard } from 'components/features';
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
    <div className="p-5 flex flex-col border border-neutral-25 rounded-xl">
      <div className="flex justify-between mb-5 text-neutral-75">
        <h4>{getContent('home.insights.title')}</h4>
        <Button
          variant="tertiary"
          size="small"
          onClick={onMoreClick}
          className="text-neutral-70"
        >
          {getContent('home.insights.moreBtn')}
          <RiArrowRightLine size={14} />
        </Button>
      </div>
      <div className="flex gap-4">
        {isFetching
          ? Array(3)
              .fill({})
              .map((_, index) => (
                <KPICard
                  key={`skeleton-${index}`}
                  isLoading={true}
                  className="bg-neutral-15 border-transparent hover:border-transparent"
                  skeletonClassName="shimmer-medium"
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
                className="bg-neutral-15 border-transparent hover:border-transparent"
              />
            ))}
      </div>
    </div>
  );
};
