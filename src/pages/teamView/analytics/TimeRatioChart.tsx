import React, { useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { Select } from 'components/forms';
import { useTeamTimeRatio } from 'globals/hooks/useTeamChart';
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
  lineColor: '#299d90',
};

const periodOptions: {
  label: string;
  value: 'daily' | 'weekly' | 'monthly';
}[] = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
];

type TimeRatioChartProps = {
  teamId: number;
  dateParams: {
    start_date: string;
    end_date: string;
  };
};

export const TimeRatioChart = ({ teamId, dateParams }: TimeRatioChartProps) => {
  const [timeRatioPeriod, setTimeRatioPeriod] = useState(periodOptions[1]);

  const timeRatioQuery = useTeamTimeRatio({
    team_id: teamId,
    ...dateParams,
    type: timeRatioPeriod.value,
  });

  const groupedData = useMemo(() => {
    return groupDataByPeriod(
      timeRatioQuery.data || [],
      timeRatioPeriod.value,
      ['ratio'],
      [],
    );
  }, [timeRatioQuery.data, timeRatioPeriod.value]);

  const currentPeriodDate = useMemo(
    () => getCurrentPeriodDate(groupedData || [], timeRatioPeriod.value),
    [groupedData, timeRatioPeriod.value],
  );

  const CustomXAxisTick = useMemo(
    () =>
      createCustomXAxisTick(
        timeRatioPeriod.value,
        chartColors.text,
        chartColors.current,
      ),
    [timeRatioPeriod.value],
  );

  return (
    <div className={styles.smallChart}>
      <div className={styles.chartHeader}>
        <h3>Avg. Meetings Time Ratio</h3>
        <Select
          options={periodOptions}
          value={timeRatioPeriod}
          onChange={setTimeRatioPeriod}
          menuPlacement="bottom"
          menuPosition="fixed"
          isSearchable={false}
        />
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={groupedData || []} margin={{ right: 10, bottom: 10 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            horizontal={true}
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={<CustomXAxisTick />}
            axisLine={{ stroke: chartColors.lines }}
            tickLine={{ stroke: chartColors.lines }}
            height={28}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 12, fill: chartColors.text }}
            axisLine={false}
            tickLine={{ stroke: chartColors.lines }}
            tickFormatter={(value) => `${value}%`}
            width={52}
          />
          <Tooltip
            content={
              <ChartTooltip
                periodType={timeRatioPeriod.value}
                valueFormatter={(value) => `${value}%`}
              />
            }
          />
          {currentPeriodDate && (
            <ReferenceLine
              x={currentPeriodDate}
              stroke={chartColors.lines}
              strokeWidth={1}
            />
          )}
          <Area
            type="linear"
            dataKey="ratio"
            stroke={chartColors.lineColor}
            fill={chartColors.lineColor}
            fillOpacity={0.1}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
