import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Sector,
  TooltipProps,
} from 'recharts';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import {
  ChartLegend,
  ChartLegendItem,
} from 'components/ChartLegend/ChartLegend';
import {
  ChartTooltip,
  ChartTooltipPayload,
} from 'pages/teamView/analytics/charts/ChartTooltip/ChartTooltip';
import styles from './ParticipantsDistributionPieChart.module.scss';
import { Meeting } from 'globals/types/Meeting';
import { formatPercentage } from 'globals/utils/formatPercentage';

const dataColors = ['#264753', '#299d90', '#e9c469'] as const;
const noMeetingsColor = '#e3e3e5';

type MeetingsByParticipantsPieChartProps<T extends string = string> = {
  data: Meeting<T>[];
  title?: React.ReactNode;
};

export const MeetingsByParticipantsPieChart = <T extends string = string>({
  data,
  title,
}: MeetingsByParticipantsPieChartProps<T>) => {
  const [activeIndex, setActiveIndex] = React.useState<number | undefined>();

  const total = data.reduce((sum, item) => sum + item.value.percent, 0);
  const isEmpty = total === 0;

  const chartData = isEmpty
    ? [
        {
          key: 'no-meetings',
          title: 'no meetings',
          value: {
            percent: 100,
            hours: 0,
          },
        },
      ]
    : data;

  const chartColors = isEmpty ? [noMeetingsColor] : dataColors;

  const legendItems: ChartLegendItem[] = data.map((item, index) => ({
    label: item.title,
    color: dataColors[index],
    key: item.key,
  }));

  const onPieEnter = (_, index: number) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(undefined);
  };

  const MeetingsByParticipantsTooltipContent = (
    props: Omit<TooltipProps<number, string>, 'payload'> & {
      payload?: ChartTooltipPayload[];
    },
  ) => {
    const mappedPayload =
      props.payload
        ?.filter((item): item is ChartTooltipPayload => Boolean(item))
        .map((item: ChartTooltipPayload) => {
          const index = chartData.findIndex((d) => d.title === item.name);
          const isNoMeetings = chartData[index]?.key === 'no-meetings';
          return {
            value: [item?.payload?.value?.percent, item?.payload?.value?.hours],
            dataKey: item.dataKey,
            formatter: (value: number) =>
              isNoMeetings ? '' : `${formatPercentage(value)}`,
            color: chartColors[index],
            name: chartData[index]?.title,
          };
        }) || [];

    return (
      <ChartTooltip {...props} payload={mappedPayload} showHoursColumn={true} />
    );
  };

  return (
    <ChartCard>
      <ChartHeader title={title} className={styles.chartHeader} />
      <div className={styles.chartContainer}>
        <div className={styles.pieContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={22}
                outerRadius={46}
                dataKey="value.percent"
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
                    outerRadius={outerRadius + 2}
                    startAngle={startAngle}
                    endAngle={endAngle}
                    fill={fill}
                    {...props}
                  />
                )}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${entry.key}`} fill={chartColors[index]} />
                ))}
              </Pie>
              <Tooltip content={<MeetingsByParticipantsTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ChartLegend items={legendItems} className={styles.legend} />
      </div>
    </ChartCard>
  );
};
