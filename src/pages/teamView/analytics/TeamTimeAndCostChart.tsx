import React, { useMemo, useState } from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  ComposedChart,
  Bar,
  ReferenceLine,
  Rectangle,
  TooltipProps,
} from 'recharts';
import { Select } from 'components/forms';
import { Tabs } from 'components/navigation';
import { useTeamTimeAndCost } from 'globals/hooks/useTeamChart';
import {
  groupDataByPeriod,
  getCurrentPeriodDate,
  createCustomXAxisTick,
} from './chartHelpers';
import { ChartTooltip } from './ChartTooltip/ChartTooltip';

import styles from './AnalyticsPage/AnalyticsPage.module.scss';

const chartColors = {
  current: '#000000',
  text: '#919191',
  lines: '#cacacc',
  recurring: '#264753',
  oneTime: '#e9c469',
  average: '#f4a462',
  averageLight: '#f4a4621a',
  cursorFill: 'rgba(0, 0, 0, 0.1)',
};

const periodOptions: {
  label: string;
  value: 'daily' | 'weekly' | 'monthly';
}[] = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
];

type TeamTimeAndCostChartProps = {
  teamId: number;
  dateParams: {
    start_date: string;
    end_date: string;
  };
};

export const TeamTimeAndCostChart = ({
  teamId,
  dateParams,
}: TeamTimeAndCostChartProps) => {
  const [mainChartPeriod, setMainChartPeriod] = useState(periodOptions[1]);
  const [activeChartTab, setActiveChartTab] = useState<'time' | 'cost'>('time');

  const timeAndCostQuery = useTeamTimeAndCost({
    team_id: teamId,
    ...dateParams,
    type: mainChartPeriod.value,
  });

  const groupedData = useMemo(() => {
    return groupDataByPeriod(
      timeAndCostQuery.data || [],
      mainChartPeriod.value,
      ['recurring', 'one-time'],
      ['avgTimePerMember', 'avgCostPerMember'],
    );
  }, [timeAndCostQuery.data, mainChartPeriod.value]);

  const currentPeriodDate = useMemo(
    () => getCurrentPeriodDate(groupedData || [], mainChartPeriod.value),
    [groupedData, mainChartPeriod.value],
  );

  const CustomXAxisTick = useMemo(
    () =>
      createCustomXAxisTick(
        mainChartPeriod.value,
        chartColors.text,
        chartColors.current,
      ),
    [mainChartPeriod.value],
  );

  const TeamTimeAndCostCursor = (props: {
    points?: Array<{ x: number; y: number }>;
    width?: number;
    height?: number;
  }) => {
    if (!props || !props.points || props.points.length === 0) return null;

    const { points, width, height } = props;
    const x = points[0].x;

    if (!groupedData || groupedData.length === 0 || !width) return null;

    const totalBars = groupedData.length;
    const columnWidth = width / totalBars;

    return (
      <Rectangle
        x={x - columnWidth / 2}
        y={0}
        width={columnWidth}
        height={height}
        fill={chartColors.cursorFill}
      />
    );
  };

  const TeamTimeAndCostTooltipContent = (
    props: TooltipProps<number, string>,
  ) => {
    return (
      <ChartTooltip
        periodType={mainChartPeriod.value}
        valueFormatter={(value) => `${value}`}
        {...props}
      />
    );
  };

  return (
    <div className={styles.mainChart}>
      <div className={styles.chartHeader}>
        <div className={styles.chartTabs}>
          <Tabs
            tabs={[
              {
                label: 'Time',
                onClick: () => setActiveChartTab('time'),
                isActive: activeChartTab === 'time',
              },
              {
                label: 'Cost',
                onClick: () => setActiveChartTab('cost'),
                isActive: activeChartTab === 'cost',
              },
            ]}
          />
        </div>
        <div className={styles.chartLegendContainer}>
          <div className={styles.chartLegend}>
            <div className={styles.legendItem}>
              <div className={`${styles.legendDot} ${styles.recurring}`}></div>
              <span>Recurring</span>
            </div>
            <div className={styles.legendItem}>
              <div className={`${styles.legendDot} ${styles.oneTime}`}></div>
              <span>One time</span>
            </div>
            <div className={styles.legendItem}>
              <div
                className={`${styles.legendDot} ${styles.average}`}
                style={{
                  backgroundColor: chartColors.averageLight,
                  border: `2px solid ${chartColors.average}`,
                }}
              ></div>
              <span>Avg. per member</span>
            </div>
          </div>
          <div className={styles.periodSelector}>
            <Select
              options={periodOptions}
              value={mainChartPeriod}
              onChange={setMainChartPeriod}
              menuPlacement="bottom"
              menuPosition="fixed"
              isSearchable={false}
            />
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart
          data={groupedData || []}
          margin={{ right: 10, bottom: 10 }}
          barSize={17}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="date"
            tick={<CustomXAxisTick />}
            axisLine={{ stroke: chartColors.lines }}
            tickLine={{ stroke: chartColors.lines }}
            height={28}
          />
          <YAxis
            orientation="left"
            yAxisId="barAxis"
            tick={{ fontSize: 12, fill: chartColors.text }}
            axisLine={false}
            tickLine={{ stroke: chartColors.lines }}
            tickFormatter={(value) => `${value}h`}
            width={54}
          />
          <YAxis
            orientation="right"
            yAxisId="averageAxis"
            tick={{ fontSize: 12, fill: chartColors.text }}
            axisLine={false}
            tickLine={{ stroke: chartColors.lines }}
            tickFormatter={(value) => 
              activeChartTab === 'time' ? `${value}h` : `$${value}`
            }
            width={54}
          />
          <Tooltip
            content={<TeamTimeAndCostTooltipContent />}
            cursor={<TeamTimeAndCostCursor />}
          />
          {currentPeriodDate && (
            <ReferenceLine
              x={currentPeriodDate}
              stroke={chartColors.lines}
              strokeWidth={1}
              yAxisId="barAxis"
            />
          )}
          <Bar
            dataKey="recurring"
            stackId="a"
            yAxisId="barAxis"
            fill={chartColors.recurring}
            radius={[2, 2, 0, 0]}
          />
          <Bar
            dataKey="one-time"
            stackId="a"
            yAxisId="barAxis"
            fill={chartColors.oneTime}
            radius={[2, 2, 0, 0]}
          />
          {activeChartTab === 'time' ? (
            <Area
              type="linear"
              dataKey="avgTimePerMember"
              name="Avg. time per member"
              yAxisId="averageAxis"
              fill={chartColors.average}
              fillOpacity={0.1}
              stroke={chartColors.average}
              strokeWidth={2}
            />
          ) : (
            <Area
              type="linear"
              dataKey="avgCostPerMember"
              name="Avg. cost per member"
              yAxisId="averageAxis"
              fill={chartColors.average}
              fillOpacity={0.1}
              stroke={chartColors.average}
              strokeWidth={2}
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};
