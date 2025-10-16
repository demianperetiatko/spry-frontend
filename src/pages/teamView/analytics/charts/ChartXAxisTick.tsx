import React, { useRef, useEffect, useState } from 'react';
import { formatChartDate, isCurrentPeriod, PeriodType } from './chartHelpers';

export type CustomXAxisTickProps = {
  x: number;
  y: number;
  payload: {
    value: string;
  };
  periodType: PeriodType;
  textColor: string;
  currentColor: string;
  totalTicks?: number;
  rangeStartDate?: string;
  rangeEndDate?: string;
};

export const ChartXAxisTick = ({
  x,
  y,
  payload,
  periodType,
  textColor,
  currentColor,
  totalTicks = 0,
  rangeStartDate,
  rangeEndDate,
}: CustomXAxisTickProps) => {
  const isCurrentTickPeriod = isCurrentPeriod(payload.value, periodType);
  const formattedDate = formatChartDate(
    payload.value,
    periodType,
    rangeStartDate,
    rangeEndDate,
  );
  const textRef = useRef<SVGTextElement>(null);
  const [textWidth, setTextWidth] = useState(0);
  const shouldRotate = totalTicks > 20;

  useEffect(() => {
    if (textRef.current) {
      const bbox = textRef.current.getBBox();
      setTextWidth(bbox.width);
    }
  }, [formattedDate]);

  const textAnchor = shouldRotate ? 'end' : 'middle';
  const textTransform = shouldRotate ? 'rotate(-45)' : '';
  const dyOffset = shouldRotate ? 8 : 12;
  const dxOffset = shouldRotate ? -4 : 0;

  return (
    <g transform={`translate(${x},${y})`}>
      {isCurrentTickPeriod && !shouldRotate && (
        <rect
          x={Math.round(-textWidth / 2) - 6}
          y={0}
          width={textWidth + 12}
          height={18}
          rx={4}
          fill={'#f0f0f2'}
        />
      )}
      <text
        ref={textRef}
        x={dxOffset}
        y={0}
        dy={dyOffset}
        textAnchor={textAnchor}
        fill={isCurrentTickPeriod ? currentColor : textColor}
        fontSize={12}
        fontWeight={isCurrentTickPeriod ? 500 : 400}
        transform={textTransform}
      >
        {formattedDate}
      </text>
    </g>
  );
};
