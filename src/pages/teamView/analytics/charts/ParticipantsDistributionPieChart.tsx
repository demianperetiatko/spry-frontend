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

const chartColors = {
  dataColors: {
    0: '#264753',
    1: '#299d90',
    2: '#e9c469',
  },
};

type ChartDataItem<T extends string = string> = {
  key: T;
  title: string;
  value: number;
};

type ParticipantsDistributionPieChartProps<T extends string = string> = {
  data: ChartDataItem<T>[];
  title?: React.ReactNode;
};

export const ParticipantsDistributionPieChart = <T extends string = string>({
  data,
  title,
}: ParticipantsDistributionPieChartProps<T>) => {
  const [activeIndex, setActiveIndex] = React.useState<number | undefined>();

  const legendItems: ChartLegendItem[] = data.map((item, index) => ({
    label: item.title,
    color: chartColors.dataColors[index as keyof typeof chartColors.dataColors],
  }));

  const onPieEnter = (_, index: number) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(undefined);
  };

  const ParticipantsDistributionTooltipContent = (
    props: TooltipProps<number, string> & {
      payload?: ChartTooltipPayload[];
    },
  ) => {
    const mappedPayload =
      props.payload?.map((item: ChartTooltipPayload) => {
        const index = data.findIndex((d) => d.title === item.name);
        return {
          value: item.value,
          dataKey: item.dataKey,
          formatter: (value: number) => `${value}%`,
          color:
            chartColors.dataColors[
              index as keyof typeof chartColors.dataColors
            ],
          name: data[index]?.title,
        };
      }) || [];

    return <ChartTooltip {...props} payload={mappedPayload} />;
  };

  return (
    <ChartCard>
      <ChartHeader title={title} className={styles.chartHeader} />
      <div className={styles.chartContainer}>
        <div className={styles.pieContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={22}
                outerRadius={46}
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
                    outerRadius={outerRadius + 2}
                    startAngle={startAngle}
                    endAngle={endAngle}
                    fill={fill}
                    {...props}
                  />
                )}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${entry.key}`}
                    fill={
                      chartColors.dataColors[
                        index as keyof typeof chartColors.dataColors
                      ]
                    }
                  />
                ))}
              </Pie>
              <Tooltip content={<ParticipantsDistributionTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ChartLegend items={legendItems} className={styles.legend} />
      </div>
    </ChartCard>
  );
};
