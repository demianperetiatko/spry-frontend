import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
} from 'recharts';
import styles from './ProductivityDistribution.module.scss';
import { TeamProductivity } from 'globals/services/teamChartServiceTypes';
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
};

type SortValue = { sort_by: string; sort_order: string };

export type SortOption = {
  label: string;
  value: SortValue;
};

type ProductivityDistributionProps = {
  data?: TeamProductivity;
  sortBy: SortOption;
  isLoading?: boolean;
};

export const ProductivityDistribution = ({
  data,
  sortBy,
  isLoading = false,
}: ProductivityDistributionProps) => {
  const teamMembersData = data?.members.map((member) => ({
    id: member.id,
    name: member.member_profile.name,
    meetingsTime: Math.max(member.meetings_time, 0.1),
    deepWork: Math.max(member.deep_work, 0.1),
    transitionTime: Math.max(member.transition_time, 0.1),
    buffers: Math.max(member.buffers, 0.1),
  }));

  const renderCustomAxisTick = ({ x, y, payload }: any) => {
    return (
      <foreignObject x={x - 200} y={y - 10} width={200} height={20}>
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
          formatter: (value: number) => `${value}h`,
        },
        deepWork: {
          name: 'Deep Work',
          color: chartColors.deep_work,
          type: 'bar',
          formatter: (value: number) => `${value}h`,
        },
        transitionTime: {
          name: 'Transition Time',
          color: chartColors.transition_time,
          type: 'bar',
          formatter: (value: number) => `${value}h`,
        },
        buffers: {
          name: 'Buffers',
          color: chartColors.buffers,
          type: 'bar',
          formatter: (value: number) => `${value}h`,
        },
      }),
      [],
    );

    const mappedPayload =
      props.payload?.map((item: ChartTooltipPayload) => {
        return {
          ...item,
          ...(item.dataKey ? legendNamesMap[item.dataKey] : {}),
        };
      }) || [];

    const total = mappedPayload.reduce((acc, entry) => {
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

  const sortedTeamData = [...(teamMembersData || [])].sort((a, b) => {
    const { sort_by: field, sort_order: order } = sortBy.value;

    if (field === 'name') {
      return order === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    }

    const fieldMap: Record<string, keyof typeof a> = {
      deep_work: 'deepWork',
      meetings_time: 'meetingsTime',
      transition_time: 'transitionTime',
      buffers: 'buffers',
    };

    const mappedField = fieldMap[field];

    if (mappedField) {
      return order === 'asc'
        ? Number(a[mappedField]) - Number(b[mappedField])
        : Number(b[mappedField]) - Number(a[mappedField]);
    }

    return 0;
  });

  return (
    <div className={styles.distributionChartContainer}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={sortedTeamData}
          layout="vertical"
          margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
          barSize={16}
          barGap={1}
        >
          <CartesianGrid
            horizontal
            strokeDasharray="3 3"
            stroke="transparent"
          />
          <XAxis type="number" hide axisLine={false} tickLine={false} />
          <YAxis
            dataKey="name"
            type="category"
            tick={renderCustomAxisTick}
            width={200}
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
          />
          <Bar
            dataKey="deepWork"
            stackId="a"
            fill={chartColors.deep_work}
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="transitionTime"
            stackId="a"
            fill={chartColors.transition_time}
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="buffers"
            stackId="a"
            fill={chartColors.buffers}
            radius={[0, 2, 2, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
