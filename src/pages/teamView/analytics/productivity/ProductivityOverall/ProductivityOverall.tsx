import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  Sector,
} from 'recharts';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import styles from './ProductivityOverall.module.scss';
import {
  ChartTooltip,
  ChartTooltipPayload,
} from '../../charts/ChartTooltip/ChartTooltip';
import {
  TeamProductivity,
  TeamProductivityItem,
} from 'globals/services/teamChartServiceTypes';
import {
  PersonalProductivity,
  PersonalProductivityItem,
} from 'globals/services/personalChartServiceTypes';
import { capitalizeFromSnakeCase } from 'globals/utils/string';
import Pill from 'components/Pill/Pill';
import TrendValue from 'components/TrendValue/TrendValue';

const chartColors = {
  meetings_time: '#264753',
  deep_work: '#e9c469',
  transition_time: '#e9975e',
  buffers: '#299d90',
  cursorFill: 'rgba(0, 0, 0, 0.05)',
};

type ProductivityOverallProps = {
  data?: TeamProductivity | PersonalProductivity;
  title?: React.ReactNode;
  isLoading?: boolean;
};

export const ProductivityOverall = ({
  data,
  title = 'Productivity',
  isLoading = false,
}: ProductivityOverallProps) => {
  const changePercentage = data?.change_percentage;
  const [activeIndex, setActiveIndex] = React.useState<number | undefined>();

  const onPieEnter = (_, index: number) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(undefined);
  };

  const ProductivityTooltipContent = (
    props: TooltipProps<number, string> & {
      payload?: ChartTooltipPayload[];
    },
  ) => {
    if (!props.active || !props.payload?.length) {
      return null;
    }

    const mappedPayload =
      props.payload?.map((item: ChartTooltipPayload) => {
        const productivityItem = data?.productivity.find(
          (productivityItem) => productivityItem.title === item.name,
        );
        return {
          value: item.value,
          dataKey: item.dataKey,
          formatter: item.formatter,
          color: chartColors[productivityItem?.title || ''],
          name: capitalizeFromSnakeCase(productivityItem?.title || ''),
        };
      }) || [];

    return <ChartTooltip {...props} payload={mappedPayload} />;
  };

  const renderLegendItem = (
    legendItem: TeamProductivityItem | PersonalProductivityItem,
    index: number,
  ) => {
    return (
      <div key={`legend-item-${index}`} className={styles.legendItem}>
        <div className={styles.legendItemContent}>
          <div className={styles.legendInfo}>
            <div
              className={styles.legendDot}
              style={{ backgroundColor: chartColors[legendItem.title] }}
            />
            <div className={styles.legendName}>
              {capitalizeFromSnakeCase(legendItem.title)}
            </div>
          </div>

          <div className={styles.legendData}>
            <div className={styles.legendValue}>{legendItem.value}%</div>
            <TrendValue
              change={`${legendItem.positive ? '+' : '-'}${legendItem.change}%`}
              isTreatedAsPositive={true}
              arrowSize={16}
            />
          </div>
        </div>
        <div className={styles.legendDivider} />
      </div>
    );
  };

  const chartContent = (
    <div className={styles.overallChartContainer}>
      <div className={styles.pieChart}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data?.productivity}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={80}
              dataKey="value"
              nameKey="title"
              startAngle={90}
              endAngle={-270}
              activeIndex={activeIndex}
              onMouseEnter={onPieEnter}
              onMouseLeave={onPieLeave}
              isAnimationActive={true}
              animationDuration={300}
              animationBegin={0}
              activeShape={({
                cx,
                cy,
                innerRadius,
                outerRadius,
                startAngle,
                endAngle,
                fill,
                ...props
              }) => (
                <Sector
                  cx={cx}
                  cy={cy}
                  innerRadius={innerRadius}
                  outerRadius={outerRadius + 4}
                  startAngle={startAngle}
                  endAngle={endAngle}
                  fill={fill}
                  {...props}
                />
              )}
            >
              {data?.productivity.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={chartColors[entry.title]} />
              ))}
            </Pie>
            <Tooltip
              content={<ProductivityTooltipContent />}
              cursor={{ color: chartColors.cursorFill }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.legend}>
        {data?.productivity.map(renderLegendItem)}
      </div>
    </div>
  );

  if (title === null) {
    return chartContent;
  }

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
      />
      {chartContent}
    </ChartCard>
  );
};
