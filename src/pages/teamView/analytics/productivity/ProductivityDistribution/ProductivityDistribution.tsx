import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
} from 'recharts';
import styles from './ProductivityDistribution.module.scss';
import {
  OrganizationMemberProductivity,
  OrganizationTeamProductivity,
} from 'globals/services/teamChartServiceTypes';
import { getDisplayName } from 'globals/services/productivityMapper';
import { toDecimal } from 'globals/utils/number';
import {
  ChartTooltip,
  ChartTooltipPayload,
} from '../../charts/ChartTooltip/ChartTooltip';

const chartColors = {
  meetings_time: '#264753',
  deep_work: '#e9c469',
  transition_time: '#e9975e',
  buffers: '#299d90',
  cursorFill: 'rgba(0, 0, 0, 0.05)',
  stroke: '#ffffff',
};

type ProductivityDistributionProps = {
  distribution?: (
    | OrganizationMemberProductivity
    | OrganizationTeamProductivity
  )[];
};

const ProductivityDistributionComponent = ({
  distribution,
}: ProductivityDistributionProps) => {
  const data = distribution?.map((item) => {
    const name = getDisplayName(item);

    return {
      id: item.id,
      name,
      meetingsTime: Math.max(item.meetings_time, 0.1),
      deepWork: Math.max(item.deep_work, 0.1),
      transitionTime: Math.max(item.transition_time, 0.1),
      buffers: Math.max(item.buffers, 0.1),
      timestamp: Date.now(), // added to force re-render and animate even if data form react-query is the same
    };
  });

  const chartSettings = {
    barSize: 18,
    barCategoryGap: 18,
    margins: { top: 0, right: 0, bottom: 0, left: 0 },
    labelSettings: {
      symbolSize: 8,
      margin: { right: 40 },
      maxWidth: 160,
    },
  };
  const itemCount = data?.length ?? 0;

  const maxNameLength =
    data?.reduce((max, item) => {
      return Math.max(max, item.name?.length ?? 0);
    }, 0) ?? 0;

  const labelWidth =
    maxNameLength * chartSettings.labelSettings.symbolSize +
    chartSettings.labelSettings.margin.right;

  const calculatedHeight =
    itemCount * (chartSettings.barSize + chartSettings.barCategoryGap) +
    chartSettings.margins.top +
    chartSettings.margins.bottom;

  const renderCustomAxisTick = ({ x, y, payload }: any) => {
    return (
      <foreignObject
        x={x - labelWidth + 8}
        y={y - 10}
        width={labelWidth}
        height={20}
      >
        <div className={styles.tickLabel}>{payload.value}</div>
      </foreignObject>
    );
  };

  const ProductivityTooltipContent = (
    props: TooltipProps<number, string> & {
      payload?: ChartTooltipPayload[];
    },
  ) => {
    const legendNamesMap = useMemo(
      () => ({
        meetingsTime: {
          name: 'Meetings Time',
          color: chartColors.meetings_time,
          type: 'bar',
          formatter: (value: number) => `${toDecimal(value)}h`,
        },
        deepWork: {
          name: 'Deep Work',
          color: chartColors.deep_work,
          type: 'bar',
          formatter: (value: number) => `${toDecimal(value)}h`,
        },
        transitionTime: {
          name: 'Transition Time',
          color: chartColors.transition_time,
          type: 'bar',
          formatter: (value: number) => `${toDecimal(value)}h`,
        },
        buffers: {
          name: 'Buffers',
          color: chartColors.buffers,
          type: 'bar',
          formatter: (value: number) => `${toDecimal(value)}h`,
        },
      }),
      [],
    );

    const mappedPayload = props.payload?.flatMap(
      (item: ChartTooltipPayload) => {
        if (!item.dataKey || !legendNamesMap[item.dataKey]) {
          return [];
        }
        return {
          ...item,
          ...legendNamesMap[item.dataKey],
        };
      },
    );

    const total = mappedPayload?.reduce((acc, entry) => {
      if (entry.type === 'bar') {
        acc += Number(entry.value);
      }
      return acc;
    }, 0);

    return (
      <ChartTooltip
        {...props}
        payload={mappedPayload}
        header={props.label}
        total={`${total}h`}
      />
    );
  };

  return (
    <div className={styles.distributionChartContainer}>
      <ResponsiveContainer width="100%" height={calculatedHeight}>
        <BarChart
          data={data}
          layout="vertical"
          barSize={chartSettings.barSize}
          barCategoryGap={chartSettings.barCategoryGap}
          margin={chartSettings.margins}
        >
          <XAxis type="number" hide />
          <YAxis
            dataKey="name"
            type="category"
            tick={renderCustomAxisTick}
            width={labelWidth}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            content={<ProductivityTooltipContent />}
            cursor={{ fill: chartColors.cursorFill }}
          />
          <Bar
            dataKey="meetingsTime"
            stackId="a"
            fill={chartColors.meetings_time}
            radius={[2, 0, 0, 2]}
            stroke={chartColors.stroke}
            strokeWidth={1}
          />
          <Bar
            dataKey="deepWork"
            stackId="a"
            fill={chartColors.deep_work}
            radius={[0, 0, 0, 0]}
            stroke={chartColors.stroke}
            strokeWidth={1}
          />
          <Bar
            dataKey="transitionTime"
            stackId="a"
            fill={chartColors.transition_time}
            radius={[0, 0, 0, 0]}
            stroke={chartColors.stroke}
            strokeWidth={1}
          />
          <Bar
            dataKey="buffers"
            stackId="a"
            fill={chartColors.buffers}
            radius={[0, 2, 2, 0]}
            stroke={chartColors.stroke}
            strokeWidth={1}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const ProductivityDistribution = React.memo(
  ProductivityDistributionComponent,
);
