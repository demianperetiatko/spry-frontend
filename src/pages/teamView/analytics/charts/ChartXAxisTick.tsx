import React from 'react';
import { PeriodType } from 'globals/services/teamChartService';
import { formatChartDate, isCurrentPeriod } from './chartHelpers';

export type CustomXAxisTickProps = {
  x: number;
  y: number;
  payload: {
    value: string;
  };
  periodType: PeriodType;
  textColor: string;
  currentColor: string;
};

export const ChartXAxisTick = ({
  x,
  y,
  payload,
  periodType,
  textColor,
  currentColor,
}: CustomXAxisTickProps) => {
  const isCurrentTickPeriod = isCurrentPeriod(payload.value, periodType);

  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={16}
        textAnchor="middle"
        fill={isCurrentTickPeriod ? currentColor : textColor}
        fontSize={12}
        fontWeight={isCurrentTickPeriod ? 500 : 400}
      >
        {formatChartDate(payload.value, periodType)}
      </text>
    </g>
  );
};
