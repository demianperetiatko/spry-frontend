import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { Select } from 'components/forms';
import {
  groupDataByPeriod,
  getCurrentPeriodDate,
  periodOptions,
  PeriodType,
} from 'pages/teamView/analytics/charts/chartHelpers';
import { ChartTooltip } from 'pages/teamView/analytics/charts/ChartTooltip/ChartTooltip';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import { ChartCard } from 'components/ChartCard/ChartCard';
import {
  ChartLegend,
  ChartLegendItem,
} from 'components/ChartLegend/ChartLegend';
import { ChartXAxisTick, CustomXAxisTickProps } from './ChartXAxisTick';

const chartColors = {
  current: '#000000',
  text: '#919191',
  lines: '#cacacc',
  cursorFill: 'rgba(0, 0, 0, 0.05)',
  dataColors: {
    0: '#264753',
    1: '#299d90',
    2: '#e9c469',
  },
};

const DEFAULT_PARTICIPANT_CATEGORIES = ['1:1', '3-5', '>5'];

type ParticipantsDistributionChartProps<T extends { date: string }> = {
  data: T[];
  chartPeriod: { label: string; value: PeriodType };
  setChartPeriod: (period: { label: string; value: PeriodType }) => void;
  title?: React.ReactNode;
};

export const ParticipantsDistributionChart = <T extends { date: string }>({
  data,
  chartPeriod,
  setChartPeriod,
  title,
}: ParticipantsDistributionChartProps<T>) => {
  const participantCategories = useMemo(() => {
    if (!data || data.length === 0) {
      return DEFAULT_PARTICIPANT_CATEGORIES;
    }

    const firstItem = data[0];
    return Object.keys(firstItem).filter((key) => key !== 'date');
  }, [data]);

  const groupedData = useMemo(() => {
    return groupDataByPeriod(
      data || [],
      chartPeriod.value,
      participantCategories,
      [],
    );
  }, [data, chartPeriod.value, participantCategories]);

  const currentPeriodDate = useMemo(
    () => getCurrentPeriodDate(groupedData || [], chartPeriod.value),
    [groupedData, chartPeriod.value],
  );

  const legendItems: ChartLegendItem[] = useMemo(
    () =>
      participantCategories.map((category, index) => ({
        label: category,
        color: chartColors.dataColors[index],
      })),
    [participantCategories],
  );

  return (
    <ChartCard>
      <ChartHeader
        title={title}
        actions={
          <>
            <ChartLegend items={legendItems} />
            <Select
              options={periodOptions}
              value={chartPeriod}
              onChange={setChartPeriod}
              menuPlacement="bottom"
              menuPosition="fixed"
              isSearchable={false}
            />
          </>
        }
      />
      <ResponsiveContainer width="100%" height={270}>
        <BarChart
          data={groupedData || []}
          margin={{ top: 26, right: 20, bottom: 20, left: 0 }}
          barSize={17}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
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
            tick={{ fontSize: 12, fill: chartColors.text }}
            axisLine={false}
            tickLine={{ stroke: chartColors.lines }}
            width={42}
          />
          <Tooltip
            content={<ChartTooltip periodType={chartPeriod.value} />}
            cursor={{ fill: chartColors.cursorFill }}
          />
          {currentPeriodDate && (
            <ReferenceLine
              x={currentPeriodDate}
              stroke={chartColors.lines}
              strokeWidth={1}
            />
          )}
          {participantCategories.map((category, index) => (
            <Bar
              key={category}
              dataKey={category}
              stackId="a"
              fill={chartColors.dataColors[index]}
              radius={[2, 2, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};
