import React from 'react';
import classNames from 'classnames';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import styles from './StackedBarChart.module.scss';

type CustomCursorProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
};

const CustomCursor = ({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
}: CustomCursorProps): JSX.Element => {
  const midX = x + width / 2;
  return (
    <g>
      <line
        x1={midX}
        y1={y}
        x2={midX}
        y2={y + height}
        className={styles.cursorLine}
      />
    </g>
  );
};

type TooltipPayloadItem = {
  dataKey: string;
  fill: string;
  value: number;
  payload: Record<string, string | number>;
};

type CustomTooltipProps = {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
};

const CustomTooltip = ({
  payload,
  label,
  active,
}: CustomTooltipProps): JSX.Element | null => {
  if (active && payload && payload.length) {
    return (
      <div className={styles.tooltipContainer}>
        <div className={styles.tooltipLabel}>{label}</div>
        {payload.map((info, index) => (
          <div className={styles.tooltipInfo} key={index}>
            <div className={styles.legendEntry}>
              <div
                className={styles.legendColorBox}
                style={
                  { '--legend-bg-color': info.fill } as React.CSSProperties
                }
              />
              <div className={styles.legendDataKey}>{info.dataKey}</div>
            </div>
            <div className={styles.legendValue}>{info.value}</div>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

type DataItem = {
  [key: string]: string | number;
};

type BarItem = {
  dataKey: string;
  fill: string;
};

type StackedBarChartProps = {
  title: React.ReactNode;
  data: DataItem[];
  xAxisKey: string;
  bars: BarItem[];
  activeXAxisLabel?: string;
};

type CustomXAxisLabelProps = {
  x: number;
  y: number;
  payload: {
    value: string;
  };
  activeXAxisLabel?: string;
};

const CustomXAxisLabel = ({
  x,
  y,
  payload,
  activeXAxisLabel,
}: CustomXAxisLabelProps): React.ReactElement<any> => {
  return (
    <g>
      <text
        x={x}
        y={y}
        dy={15}
        textAnchor="middle"
        className={classNames(styles.xAxisLabel, {
          [styles.active]: payload.value === activeXAxisLabel,
        })}
        fontSize={12}
        fontFamily="Roboto"
      >
        {payload.value}
      </text>
    </g>
  );
};

const StackedBarChart = ({
  title,
  data,
  xAxisKey,
  bars,
  activeXAxisLabel = '',
}: StackedBarChartProps): JSX.Element => {
  const isValidDataPoint = (
    chartData: DataItem[],
    axisKey: string,
    label: string,
  ): boolean => {
    return chartData.some((item) => item[axisKey] === label);
  };

  const renderReferenceLine = (
    chartData: DataItem[],
    axisKey: string,
    activeLabel: string,
  ): JSX.Element | null => {
    if (!activeLabel || !chartData.length) {
      return null;
    }

    if (isValidDataPoint(chartData, axisKey, activeLabel)) {
      return (
        <ReferenceLine
          x={activeLabel}
          className={styles.referenceLine}
          strokeWidth={1}
        />
      );
    }

    return null;
  };

  return (
    <div className={styles.chartContainer}>
      <div className={styles.chartHeader}>
        <div className={styles.chartTitle}>{title}</div>
        <div className={styles.legendContainer}>
          {bars.map((bar, index) => (
            <div className={styles.legendEntry} key={index}>
              <div
                className={styles.legendColorBox}
                style={{ '--legend-bg-color': bar.fill } as React.CSSProperties}
              />
              <div className={styles.legendDataKey}>{bar.dataKey}</div>
            </div>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={264}>
        <BarChart
          data={data}
          margin={{ top: 8, right: 28, left: -10, bottom: 24 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            className={styles.gridLine}
            height={1}
            vertical={false}
          />
          <XAxis
            dataKey={xAxisKey}
            tick={(props) => (
              <CustomXAxisLabel
                {...props}
                activeXAxisLabel={activeXAxisLabel}
              />
            )}
            axisLine={{ className: styles.axisLine }}
            tickLine={{ className: styles.tickLine }}
          />
          <YAxis
            tick={{
              fontSize: 12,
              fontFamily: 'Roboto',
              className: styles.yAxisTick,
            }}
            interval={0}
            tickCount={6}
            tickLine={false}
            axisLine={false}
          />
          {renderReferenceLine(data, xAxisKey, activeXAxisLabel)}
          {bars.map((bar, index) => (
            <Bar
              key={index}
              dataKey={bar.dataKey}
              stackId="a"
              fill={bar.fill}
              maxBarSize={data.length > 28 ? 9 : 18}
            />
          ))}
          <Tooltip content={<CustomTooltip />} cursor={<CustomCursor />} />
          <ReferenceLine y={0} className={styles.zeroLine} height={1} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StackedBarChart;
