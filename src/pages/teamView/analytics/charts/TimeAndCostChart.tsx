import React, { useCallback, useMemo } from 'react';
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
import {
  groupDataByPeriod,
  getCurrentPeriodDate,
  periodOptions,
  PeriodType,
} from './chartHelpers';
import { ChartTooltip } from './ChartTooltip/ChartTooltip';
import { TimeAndCostData } from 'globals/services/teamChartService';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import {
  ChartLegend,
  ChartLegendItem,
} from 'components/ChartLegend/ChartLegend';
import { ChartXAxisTick, CustomXAxisTickProps } from './ChartXAxisTick';
import { PersonalTimeAndCostData } from 'globals/services/personalChartService';

const chartColors = {
  current: '#000000',
  text: '#919191',
  lines: '#cacacc',
  dataColors: {
    0: '#264753',
    1: '#e9c469',
  },
  average: '#f4a462',
  averageLight: '#f4a4621a',
  cursorFill: 'rgba(0, 0, 0, 0.05)',
};

type ChartCategory = {
  label: string;
  value: string;
  shouldShow: () => boolean;
};

type TeamTimeAndCostChartProps = {
  data: TimeAndCostData[] | PersonalTimeAndCostData[];
  chartPeriod: { label: string; value: PeriodType };
  setChartPeriod: (period: { label: string; value: PeriodType }) => void;
  title?: React.ReactNode;
  barChartCategories?: ChartCategory[];
  lineChartCategories?: ChartCategory[];
  leftAxisFormatter?: (value: number) => string;
  rightAxisFormatter?: (value: number) => string;
};

export const TeamTimeAndCostChart = ({
  data,
  chartPeriod,
  setChartPeriod,
  title,
  barChartCategories = [],
  lineChartCategories = [],
  leftAxisFormatter,
  rightAxisFormatter,
}: TeamTimeAndCostChartProps) => {
  const [visibleBarCategories, visibleLineCategories] = useMemo(
    () => [
      barChartCategories.filter((category) => category.shouldShow()),
      lineChartCategories.filter((category) => category.shouldShow()),
    ],
    [barChartCategories, lineChartCategories],
  );

  const [barChartValues, lineChartValues] = useMemo(
    () => [
      visibleBarCategories.map((category) => category.value),
      visibleLineCategories.map((category) => category.value),
    ],
    [visibleBarCategories, visibleLineCategories],
  );

  const groupedData = useMemo(() => {
    return groupDataByPeriod(
      data || [],
      chartPeriod.value,
      barChartValues,
      lineChartValues,
    );
  }, [data, chartPeriod.value, barChartValues, lineChartValues]);

  const currentPeriodDate = useMemo(
    () => getCurrentPeriodDate(groupedData || [], chartPeriod.value),
    [groupedData, chartPeriod.value],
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
        y={26}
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
        periodType={chartPeriod.value}
        valueFormatter={(value) => `${value}`}
        {...props}
      />
    );
  };

  const legendItems: ChartLegendItem[] = useMemo(() => {
    const barChartLegendItems = visibleBarCategories.map<ChartLegendItem>(
      (category, index) => ({
        label: category.label,
        color: chartColors.dataColors[index],
      }),
    );

    const lineChartLegendItems = visibleLineCategories.map<ChartLegendItem>(
      (category) => ({
        label: category.label,
        color: chartColors.averageLight,
        borderColor: chartColors.average,
      }),
    );

    return [...barChartLegendItems, ...lineChartLegendItems];
  }, [visibleBarCategories, visibleLineCategories]);

  const handleLineChartTickFormat = useCallback(
    (value: number) => {
      return rightAxisFormatter ? rightAxisFormatter(value) : String(value);
    },
    [rightAxisFormatter],
  );

  const handleBarChartTickFormat = useCallback(
    (value: number) => {
      return leftAxisFormatter ? leftAxisFormatter(value) : String(value);
    },
    [leftAxisFormatter],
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
        <ComposedChart
          data={groupedData || []}
          margin={{ top: 26, right: 20, bottom: 20, left: 4 }}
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
            orientation="left"
            yAxisId="barAxis"
            tick={{ fontSize: 12, fill: chartColors.text }}
            axisLine={false}
            tickLine={{ stroke: chartColors.lines }}
            tickFormatter={handleBarChartTickFormat}
            width={60}
          />
          {rightAxisFormatter && (
            <YAxis
              orientation="right"
              yAxisId="averageAxis"
              tick={{ fontSize: 12, fill: chartColors.text }}
              axisLine={false}
              tickLine={{ stroke: chartColors.lines }}
              tickFormatter={handleLineChartTickFormat}
              width={30}
            />
          )}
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
          {visibleBarCategories.map((category, index) => (
            <Bar
              key={category.value}
              dataKey={category.value}
              stackId="a"
              yAxisId="barAxis"
              fill={chartColors.dataColors[index]}
              radius={[2, 2, 0, 0]}
            />
          ))}
          {visibleLineCategories.map((category) => (
            <Area
              key={category.value}
              type="linear"
              dataKey={category.value}
              name={category.label}
              yAxisId="averageAxis"
              fill={chartColors.average}
              fillOpacity={0.1}
              stroke={chartColors.average}
              strokeWidth={2}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};
