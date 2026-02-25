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
import { OrganizationProductivityItem } from 'globals/services/teamChartServiceTypes';
import { PersonalProductivityItem } from 'globals/services/personalChartServiceTypes';
import Pill from 'components/Pill/Pill';
import TrendValue from 'components/TrendValue/TrendValue';
import classNames from 'classnames';
import { formatPercentage } from 'globals/utils/formatPercentage';
import { useContent } from '../../../../../globals/hooks/useContent';
import TooltipWrapper from '../../../../../components/Tooltip/Tooltip';
import item from '../../../../agenda/Template/Item/Item';

const chartColors = {
  meetings_time: '#264753',
  deep_work: '#e9c469',
  transition_time: '#e9975e',
  buffers: '#299d90',
  cursorFill: 'rgba(0, 0, 0, 0.05)',
};

const noMeetingsColor = '#e3e3e5';

type NoMeetingsItem = {
  key: string;
  title: string;
  value: {
    percent: number;
    hours: number;
  };
  change: string;
  positive: boolean;
};

type ChartDataItem =
  | OrganizationProductivityItem
  | PersonalProductivityItem
  | NoMeetingsItem;

type ProductivityOverallProps = {
  productivity?: (OrganizationProductivityItem | PersonalProductivityItem)[];
  title?: React.ReactNode;
};

const ProductivityOverallComponent = ({
  productivity,
  title = 'Productivity',
}: ProductivityOverallProps) => {
  const { getContent } = useContent();
  const [activeIndex, setActiveIndex] = React.useState<number | undefined>();

  const total =
    productivity?.reduce((sum, item) => sum + (item.value?.percent ?? 0), 0) ??
    0;
  const isEmpty = total === 0;

  const chartData: ChartDataItem[] | undefined = isEmpty
    ? [
        {
          key: 'no-meetings',
          title: 'no meetings',
          value: {
            percent: 100,
            hours: 0,
          },
          change: '',
          positive: false,
        },
      ]
    : productivity;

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

    const mappedPayload = props.payload?.flatMap(
      (item: ChartTooltipPayload) => {
        const productivityItem = chartData?.find(
          (productivityItem) => productivityItem.key === item.name,
        );
        if (!productivityItem) {
          return [];
        }
        const isNoMeetings = productivityItem.key === 'no-meetings';
        return {
          value: [
            Math.round(productivityItem?.value?.percent ?? 0),
            productivityItem?.value?.hours ?? 0,
          ],
          name: productivityItem.title,
          formatter: (value: number) =>
            isNoMeetings ? '' : `${formatPercentage(value)}`,
          color: isNoMeetings
            ? noMeetingsColor
            : chartColors[productivityItem.key],
        };
      },
    );

    return (
      <ChartTooltip {...props} payload={mappedPayload} showHoursColumn={true} />
    );
  };

  const renderLegendItem = (
    legendItem: OrganizationProductivityItem | PersonalProductivityItem,
    index: number,
  ) => {
    return (
      <TooltipWrapper
        key={legendItem.key}
        trigger={'hover'}
        overlay={getContent(`analytics.tooltips.${legendItem.key as never}`)}
      >
        <div className={styles.legendItem}>
          <div className={styles.legendInfo}>
            <div
              className={styles.legendDot}
              style={{ backgroundColor: chartColors[legendItem.key] }}
            />
            <div className={styles.legendName}>{legendItem.title}</div>
          </div>

          <div className={styles.legendData}>
            <div
              className={styles.legendValue}
            >{`${formatPercentage(legendItem.value?.percent) ?? 0}`}</div>
            <TrendValue
              change={legendItem.change}
              isPositive={legendItem.positive}
              arrowSize={16}
              className={styles.trendValue}
            />
          </div>
        </div>
      </TooltipWrapper>
    );
  };

  const deepWorkItem = productivity?.find((item) => item.key === 'deep_work');

  const chartContent = (
    <div
      className={classNames(styles.overallChartContainer, {
        [styles.withTitle]: title !== null,
      })}
    >
      <div className={styles.pieChart}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={80}
              dataKey="value.percent"
              nameKey="key"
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
              {chartData?.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    entry.key === 'no-meetings'
                      ? noMeetingsColor
                      : chartColors[entry.key]
                  }
                />
              ))}
            </Pie>
            <Tooltip
              content={<ProductivityTooltipContent />}
              cursor={{ color: chartColors.cursorFill }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.legend}>{productivity?.map(renderLegendItem)}</div>
    </div>
  );

  if (title === null) {
    return chartContent;
  }

  const renderDeepWorkPill = () => {
    if (!deepWorkItem?.value?.percent) {
      return (
        <Pill label={`No time for Deep work this period`} color={'error'} />
      );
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
      />
      {chartContent}
    </ChartCard>
  );
};

export const ProductivityOverall = React.memo(ProductivityOverallComponent);
