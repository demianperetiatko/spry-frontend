import React from 'react';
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
        stroke="var(--color-neutral-40)"
        strokeWidth={1}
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
      <div className="box-border bg-neutral-0 rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.2)] p-2 w-33.75">
        <div className="t-body1">{label}</div>
        {payload.map((info, index) => (
          <div className="flex justify-between items-center" key={index}>
            <div className="flex items-center text-neutral-70 t-helper">
              <div
                className="w-3 h-3 rounded-[10px] mr-1.25"
                style={{ backgroundColor: info.fill }}
              />
              <div className="t-helper">{info.dataKey}</div>
            </div>
            <div className="t-helper">{info.value}</div>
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
  const isActive = payload.value === activeXAxisLabel;
  return (
    <g>
      <text
        x={x}
        y={y}
        dy={15}
        textAnchor="middle"
        fill={isActive ? 'var(--color-neutral-80)' : 'var(--color-neutral-50)'}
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
          stroke="var(--color-neutral-40)"
          strokeWidth={1}
        />
      );
    }

    return null;
  };

  return (
    <div className="w-full rounded-lg border border-neutral-30">
      <div className="py-4 px-7 pl-5 flex justify-between items-center">
        <div className="flex justify-between items-center">{title}</div>
        <div className="flex flex-row items-center gap-4">
          {bars.map((bar, index) => (
            <div
              key={index}
              className="flex items-center text-neutral-70 t-helper"
            >
              <div
                className="w-3 h-3 rounded-[10px] mr-[5px]"
                style={{ backgroundColor: bar.fill }}
              />
              <div className="t-helper">{bar.dataKey}</div>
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
            stroke="var(--color-neutral-40)"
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
            axisLine={{ stroke: 'var(--color-neutral-40)' }}
            tickLine={{ stroke: 'var(--color-neutral-40)' }}
          />
          <YAxis
            tick={{
              fontSize: 12,
              fontFamily: 'Roboto',
              fill: 'var(--color-neutral-50)',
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
          <ReferenceLine y={0} stroke="var(--color-neutral-40)" height={1} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StackedBarChart;
