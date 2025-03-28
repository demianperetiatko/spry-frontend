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
  lineChartCategories?: (ChartCategory & {
    formatter: (value: number) => string;
  })[];
};

export const TeamTimeAndCostChart = ({
  data,
  chartPeriod,
  setChartPeriod,
  title,
  barChartCategories = [],
  lineChartCategories = [],
}: TeamTimeAndCostChartProps) => {
  const [barChartValues, lineChartValues] = useMemo(() => {
    const getVisibleValues = (categories: ChartCategory[]) =>
      categories.reduce<string[]>(
        (values, category) =>
          category.shouldShow() ? [...values, category.value] : values,
        [],
      );

    return [
      getVisibleValues(barChartCategories),
      getVisibleValues(lineChartCategories),
    ];
  }, [barChartCategories, lineChartCategories]);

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
    const barChartLegendItems = barChartCategories.reduce<ChartLegendItem[]>(
      (items, category, index) =>
        category.shouldShow()
          ? [
              ...items,
              {
                label: category.label,
                color: chartColors.dataColors[index],
              },
            ]
          : items,
      [],
    );

    const lineChartLegendItems = lineChartCategories.reduce<ChartLegendItem[]>(
      (items, category) =>
        category.shouldShow()
          ? [
              ...items,
              {
                label: category.label,
                color: chartColors.averageLight,
                borderColor: chartColors.average,
              },
            ]
          : items,
      [],
    );

    return [...barChartLegendItems, ...lineChartLegendItems];
  }, [barChartCategories, lineChartCategories]);

  const handleTickFormat = useCallback(
    (value: number) => {
      const visibleCategory = lineChartCategories.find((category) =>
        category.shouldShow(),
      );
      return visibleCategory ? visibleCategory.formatter(value) : String(value);
    },
    [lineChartCategories],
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
            tickFormatter={(value) => `${value}h`}
            width={60}
          />
          <YAxis
            orientation="right"
            yAxisId="averageAxis"
            tick={{ fontSize: 12, fill: chartColors.text }}
            axisLine={false}
            tickLine={{ stroke: chartColors.lines }}
            tickFormatter={handleTickFormat}
            width={30}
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
          {barChartCategories
            .filter((category) => category.shouldShow())
            .map((category, index) => (
              <Bar
                key={category.value}
                dataKey={category.value}
                stackId="a"
                yAxisId="barAxis"
                fill={chartColors.dataColors[index]}
                radius={[2, 2, 0, 0]}
              />
            ))}
          {lineChartCategories
            .filter((category) => category.shouldShow())
            .map((category) => (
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
