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
  formatChartDate,
  getAxisConfig,
  extendTicks,
} from './chartHelpers';
import { ChartTooltip, ChartTooltipPayload } from './ChartTooltip/ChartTooltip';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import {
  ChartLegend,
  ChartLegendItem,
} from 'components/ChartLegend/ChartLegend';
import { ChartXAxisTick, CustomXAxisTickProps } from './ChartXAxisTick';
import { PersonalTimeAndCost } from 'globals/services/personalChartServiceTypes';
import { TeamTimeAndCost } from 'globals/services/teamChartServiceTypes';
import { useOrganization } from 'globals/hooks';
import { useNavigate } from 'react-router-dom';
import NoItemsCallout from '../emptyStates/NoItemsCallout/NoItemsCallout';
import { StackedBarWithSeparator } from './StackedBarWithSeparator';

import styles from './TimeAndCostChart.module.scss';

const chartColors = {
  current: '#000000',
  text: '#919191',
  lines: '#cacacc',
  dataColors: {
    0: '#264753',
    1: '#e9c469',
  },
  average: '#27C2B1',
  averageLight: '#27C2B11a',
  cursorFill: 'rgba(0, 0, 0, 0.05)',
  separatorFill: '#ffffff',
};

type ChartCategory = {
  label: string;
  value: string;
  shouldShow: () => boolean;
  key?: string;
};

type TeamTimeAndCostChartProps = {
  data: TeamTimeAndCost[] | PersonalTimeAndCost[];
  chartPeriod: { label: string; value: PeriodType };
  setChartPeriod: (period: { label: string; value: PeriodType }) => void;
  title?: React.ReactNode;
  barChartCategories?: ChartCategory[];
  lineChartCategories?: ChartCategory[];
  leftAxisFormatter?: (value: number) => string;
  rightAxisFormatter?: (value: number) => string;
  activeTab?: 'time' | 'cost';
  rangeStartDate?: string;
  rangeEndDate?: string;
};

export const TeamTimeAndCostChart = ({
  data = [],
  chartPeriod,
  setChartPeriod,
  title,
  barChartCategories = [],
  lineChartCategories = [],
  leftAxisFormatter,
  rightAxisFormatter,
  activeTab = 'time',
  rangeStartDate,
  rangeEndDate,
}: TeamTimeAndCostChartProps) => {
  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;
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
      data,
      chartPeriod.value,
      barChartValues,
      lineChartValues,
    );
  }, [data, chartPeriod.value, barChartValues, lineChartValues]);

  const { barAxisConfig, lineAxisConfig } = useMemo(() => {
    let barChartMax = 0;
    let lineChartMax = 0;

    groupedData.forEach((dataPoint) => {
      const barSum = barChartValues.reduce((sum, key) => {
        return sum + (Number(dataPoint[key]) || 0);
      }, 0);
      barChartMax = Math.max(barChartMax, barSum);

      lineChartValues.forEach((key) => {
        lineChartMax = Math.max(lineChartMax, Number(dataPoint[key]) || 0);
      });
    });

    const initialBarAxisConfig = getAxisConfig(barChartMax, false);
    const initialLineAxisConfig = getAxisConfig(lineChartMax, true);

    const barTickCount = initialBarAxisConfig.ticks.length;
    const lineTickCount = initialLineAxisConfig.ticks.length;
    const maxTickCount = Math.max(barTickCount, lineTickCount);

    return {
      barAxisConfig:
        barTickCount < maxTickCount
          ? extendTicks(initialBarAxisConfig, maxTickCount)
          : initialBarAxisConfig,
      lineAxisConfig:
        lineTickCount < maxTickCount
          ? extendTicks(initialLineAxisConfig, maxTickCount)
          : initialLineAxisConfig,
    };
  }, [groupedData, barChartValues, lineChartValues]);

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
    props: Omit<TooltipProps<number, string>, 'payload'> & {
      payload?: ChartTooltipPayload[];
    },
  ) => {
    const legendNamesMap = useMemo(() => {
      const barNames = visibleBarCategories.reduce(
        (acc, category, index) => ({
          ...acc,
          [category.value]: {
            name: category.label,
            color: chartColors.dataColors[index],
            type: 'bar',
            formatter: handleBarChartTickFormat,
          },
        }),
        {},
      );

      const lineNames = visibleLineCategories.reduce(
        (acc, category) => ({
          ...acc,
          [category.value]: {
            name: category.label,
            color: chartColors.averageLight,
            stroke: chartColors.average,
            type: 'line',
            formatter: handleLineChartTickFormat,
          },
        }),
        {},
      );

      return {
        ...barNames,
        ...lineNames,
      };
    }, []);

    const mappedPayload = useMemo(
      () =>
        props.payload
          ?.filter((item): item is ChartTooltipPayload => Boolean(item))
          .flatMap((item: ChartTooltipPayload) => {
            if (!item.dataKey || !legendNamesMap[item.dataKey]) {
              return [];
            }
            return {
              ...item,
              ...legendNamesMap[item.dataKey],
            };
          })
          .sort((a) => {
            return a.type === 'bar' ? -1 : 1;
          }),
      [props.payload, legendNamesMap],
    );

    return (
      <ChartTooltip
        {...props}
        payload={mappedPayload}
        header={formatChartDate(
          props.label ?? '',
          chartPeriod.value,
          rangeStartDate,
          rangeEndDate,
        )}
        total={handleBarChartTickFormat(
          mappedPayload?.reduce((acc, entry) => {
            if (entry.type === 'bar') {
              acc += Number(entry.value);
            }
            return acc;
          }, 0),
        )}
      />
    );
  };

  const legendItems: ChartLegendItem[] = useMemo(() => {
    const barChartLegendItems = visibleBarCategories.map<ChartLegendItem>(
      (category, index) => ({
        label: category.label,
        color: chartColors.dataColors[index],
        key: category.key,
      }),
    );

    const lineChartLegendItems = visibleLineCategories.map<ChartLegendItem>(
      (category) => ({
        label: category.label,
        color: chartColors.averageLight,
        borderColor: chartColors.average,
        key: category.key,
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

  const totalTicks = groupedData?.length || 0;
  const shouldRotateTicks = totalTicks > 20;
  const xAxisHeight = shouldRotateTicks ? 48 : 28;

  const navigate = useNavigate();

  const chartHeaderActions = (
    <Select
      options={periodOptions}
      value={chartPeriod}
      onChange={setChartPeriod}
      menuPlacement="bottom"
      menuPosition="fixed"
      isSearchable={false}
      styles={{
        container: (base) => ({
          ...base,
          width: '120px',
        }),
      }}
    />
  );

  if (activeTab === 'cost' && !costSettingsData?.cost_is_active) {
    return (
      <ChartCard>
        <ChartHeader
          title={title}
          actions={chartHeaderActions}
          className={styles.chartHeader}
        />
        <NoItemsCallout
          className={styles.noCostsCallout}
          title="Gain deeper insights with meetings cost tracking"
          message="Set individual or average member rates, choose a currency  and define visibility rules for sensitive data."
          button={{
            text: 'Set up cost',
            onClick: () => {
              navigate('/settings/meetings-costs');
            },
          }}
        />
      </ChartCard>
    );
  }

  return (
    <ChartCard>
      <ChartHeader
        title={title}
        actions={chartHeaderActions}
        className={styles.chartHeader}
      />
      <ChartLegend items={legendItems} className={styles.chartLegend} />
      <ResponsiveContainer width="100%" height={270}>
        <ComposedChart
          data={groupedData || []}
          margin={{
            top: 26,
            right: 20,
            bottom: shouldRotateTicks ? 40 : 20,
            left: 4,
          }}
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
                totalTicks={totalTicks}
                rangeStartDate={rangeStartDate}
                rangeEndDate={rangeEndDate}
              />
            )}
            axisLine={{ stroke: chartColors.lines }}
            tickLine={{ stroke: chartColors.lines }}
            height={xAxisHeight}
          />
          <YAxis
            orientation="left"
            yAxisId="barAxis"
            tick={{ fontSize: 12, fill: chartColors.text }}
            axisLine={false}
            tickLine={{ stroke: chartColors.lines }}
            tickFormatter={handleBarChartTickFormat}
            width={60}
            domain={barAxisConfig.domain}
            ticks={barAxisConfig.ticks}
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
              domain={lineAxisConfig.domain}
              ticks={lineAxisConfig.ticks}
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
          {visibleBarCategories.map((category, index) => (
            <Bar
              key={category.value}
              dataKey={category.value}
              stackId="a"
              yAxisId="barAxis"
              fill={chartColors.dataColors[index]}
              shape={StackedBarWithSeparator({
                visibleBarCategories,
                index,
                separatorColor: chartColors.separatorFill,
              })}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};
