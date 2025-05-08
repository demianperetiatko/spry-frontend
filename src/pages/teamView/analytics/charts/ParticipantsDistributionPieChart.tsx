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

const transformDataFormat = (data: {
  one_to_one: number;
  three_to_five: number;
  more_than_five: number;
}) => {
  return [
    { name: '1:1', value: data?.one_to_one },
    { name: '3-5', value: data?.three_to_five },
    { name: '>5', value: data?.more_than_five },
  ];
};

type ParticipantsDistributionPieChartProps = {
  data: { one_to_one: number; three_to_five: number; more_than_five: number };
  title?: React.ReactNode;
};

export const ParticipantsDistributionPieChart = ({
  data,
  title,
}: ParticipantsDistributionPieChartProps) => {
  const chartData = transformDataFormat(data);
  const [activeIndex, setActiveIndex] = React.useState<number | undefined>();

  const legendItems: ChartLegendItem[] = chartData.map((item, index) => ({
    label: item.name,
    color: chartColors.dataColors[index],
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
        const index = chartData.findIndex((data) => data.name === item.name);
        return {
          value: item.value,
          dataKey: item.dataKey,
          formatter: item.formatter,
          color: chartColors.dataColors[index],
          name: chartData[index]?.name,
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
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={22}
                outerRadius={46}
                dataKey="value"
                nameKey="name"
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
                  <Cell
                    key={`cell-${index}`}
                    fill={chartColors.dataColors[index]}
                  />
                ))}
              </Pie>
              <Tooltip content={<ParticipantsDistributionTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className={styles.legendContainer}>
          <ChartLegend items={legendItems} className={styles.legend} />
        </div>
      </div>
    </ChartCard>
  );
};
