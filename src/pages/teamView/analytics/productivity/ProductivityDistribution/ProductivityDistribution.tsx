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
import { formatPercentage } from 'globals/utils/formatPercentage';
import { formatTime } from 'globals/utils/formatTime';
import {
  ChartTooltip,
  ChartTooltipPayload,
} from '../../charts/ChartTooltip/ChartTooltip';
import { ChartTooltipPortal } from '../../charts/ChartTooltipPortal';
import { useProfile } from 'globals/hooks';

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
  customContent?: React.ReactNode;
};

const ProductivityDistributionComponent = ({
  distribution,
  customContent,
}: ProductivityDistributionProps) => {
  const { profile } = useProfile();

  const data = distribution?.map((item) => {
    const name = getDisplayName(profile?.id, item);

    const totalMeetingHours =
      item.meetings_time.hours +
      item.deep_work.hours +
      item.transition_time.hours +
      item.buffers.hours;

    return {
      id: item.id,
      name,
      meetingsTimePercent: item.meetings_time.percent,
      deepWorkPercent: item.deep_work.percent,
      transitionTimePercent: item.transition_time.percent,
      buffersPercent: item.buffers.percent,
      meetingsTime: Math.max(item.meetings_time.hours, 0),
      deepWork: Math.max(item.deep_work.hours, 0),
      transitionTime: Math.max(item.transition_time.hours, 0),
      buffers: Math.max(item.buffers.hours, 0),
      totalMeetingHours,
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
    props: Omit<TooltipProps<number, string>, 'payload'> & {
      payload?: ChartTooltipPayload[];
    },
  ) => {
    const legendNamesMap = useMemo(
      () => ({
        meetingsTimePercent: {
          name: 'Meetings Time',
          color: chartColors.meetings_time,
          type: 'bar',
          formatter: formatPercentage,
        },
        deepWorkPercent: {
          name: 'Deep Work',
          color: chartColors.deep_work,
          type: 'bar',
          formatter: formatPercentage,
        },
        transitionTimePercent: {
          name: 'Transition Time',
          color: chartColors.transition_time,
          type: 'bar',
          formatter: formatPercentage,
        },
        buffersPercent: {
          name: 'Buffers',
          color: chartColors.buffers,
          type: 'bar',
          formatter: formatPercentage,
        },
      }),
      [],
    );

    const chartDataItem = data?.find((d) => d.name === props.label);

    const mappedPayload = props.payload
      ?.filter((item): item is ChartTooltipPayload => Boolean(item))
      .flatMap((item: ChartTooltipPayload) => {
        if (!item.dataKey || !legendNamesMap[item.dataKey]) {
          return [];
        }

        const valueMap = {
          meetingsTimePercent: [
            chartDataItem?.meetingsTimePercent,
            chartDataItem?.meetingsTime,
          ],
          deepWorkPercent: [
            chartDataItem?.deepWorkPercent,
            chartDataItem?.deepWork,
          ],
          transitionTimePercent: [
            chartDataItem?.transitionTimePercent,
            chartDataItem?.transitionTime,
          ],
          buffersPercent: [
            chartDataItem?.buffersPercent,
            chartDataItem?.buffers,
          ],
        };

        return {
          ...item,
          ...legendNamesMap[item.dataKey],
          value: valueMap[item.dataKey] || item.value,
        };
      },
    );

    return (
      <ChartTooltipPortal
        active={props.active}
        coordinate={props.coordinate as any}
      >
        <ChartTooltip
          {...props}
          payload={mappedPayload}
          header={props.label}
          total={formatTime(chartDataItem?.totalMeetingHours)}
          showHoursColumn={true}
        />
      </ChartTooltipPortal>
    );
  };

  return (
    <div className={styles.distributionChartContainer}>
      {customContent ?? (
        <ResponsiveContainer width="100%" height={calculatedHeight}>
          <BarChart
            data={data}
            layout="vertical"
            barSize={chartSettings.barSize}
            barCategoryGap={chartSettings.barCategoryGap}
            margin={chartSettings.margins}
          >
            <XAxis type="number" hide domain={[0, 100]} />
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
              position={{ x: 0, y: 0 }}
              wrapperStyle={{ visibility: 'hidden' }}
            />
            <Bar
              dataKey="meetingsTimePercent"
              stackId="a"
              fill={chartColors.meetings_time}
              radius={[2, 0, 0, 2]}
              stroke={chartColors.stroke}
              strokeWidth={1}
            />
            <Bar
              dataKey="deepWorkPercent"
              stackId="a"
              fill={chartColors.deep_work}
              radius={[0, 0, 0, 0]}
              stroke={chartColors.stroke}
              strokeWidth={1}
            />
            <Bar
              dataKey="transitionTimePercent"
              stackId="a"
              fill={chartColors.transition_time}
              radius={[0, 0, 0, 0]}
              stroke={chartColors.stroke}
              strokeWidth={1}
            />
            <Bar
              dataKey="buffersPercent"
              stackId="a"
              fill={chartColors.buffers}
              radius={[0, 2, 2, 0]}
              stroke={chartColors.stroke}
              strokeWidth={1}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export const ProductivityDistribution = React.memo(
  ProductivityDistributionComponent,
);
