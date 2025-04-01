import React, { useMemo } from 'react';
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
  periodOptions,
} from './chartHelpers';
import { ChartTooltip } from './ChartTooltip/ChartTooltip';
import { PeriodType } from 'globals/services/teamChartService';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import { ChartXAxisTick } from './ChartXAxisTick';
import { CustomXAxisTickProps } from './ChartXAxisTick';

const chartColors = {
  current: '#000000',
  text: '#919191',
  lines: '#cacacc',
  lineColor: '#299d90',
};

type TimeRatioChartProps = {
  teamId: number;
  dateParams: {
    start_date: string;
    end_date: string;
  };
  chartPeriod: { label: string; value: PeriodType };
  setChartPeriod: (period: { label: string; value: PeriodType }) => void;
};

export const TimeRatioChart = ({
  teamId,
  dateParams,
  chartPeriod,
  setChartPeriod,
}: TimeRatioChartProps) => {
  const timeRatioQuery = useTeamTimeRatio({
    team_id: teamId,
    ...dateParams,
  });

  const groupedData = useMemo(() => {
    return groupDataByPeriod(
      timeRatioQuery.data || [],
      chartPeriod.value,
      ['ratio'],
      [],
    );
  }, [timeRatioQuery.data, chartPeriod.value]);

  const currentPeriodDate = useMemo(
    () => getCurrentPeriodDate(groupedData || [], chartPeriod.value),
    [groupedData, chartPeriod.value],
  );

  return (
    <ChartCard>
      <ChartHeader
        title="Avg. Meetings Time Ratio"
        actions={
          <Select
            options={periodOptions}
            value={chartPeriod}
            onChange={setChartPeriod}
            menuPlacement="bottom"
            menuPosition="fixed"
            isSearchable={false}
          />
        }
      />
      <ResponsiveContainer width="100%" height={270}>
        <AreaChart
          data={groupedData || []}
          margin={{ top: 26, right: 20, bottom: 20, left: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            horizontal={true}
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={(props: CustomXAxisTickProps) => (
              <ChartXAxisTick
                {...props}
                periodType={chartPeriod.value}
                textColor={chartColors.text}
                currentColor={chartColors.current}
              />
            )}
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
                periodType={chartPeriod.value}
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
    </ChartCard>
  );
};
