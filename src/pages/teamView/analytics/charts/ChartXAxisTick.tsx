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
  const formattedDate = formatChartDate(payload.value, periodType);
  const textRef = useRef<SVGTextElement>(null);
  const [textWidth, setTextWidth] = useState(0);

  useEffect(() => {
    if (textRef.current) {
      const bbox = textRef.current.getBBox();
      setTextWidth(bbox.width);
    }
  }, [formattedDate]);

  return (
    <g transform={`translate(${x},${y})`}>
      {isCurrentTickPeriod && (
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
        x={0}
        y={0}
        dy={12}
        textAnchor="middle"
        fill={isCurrentTickPeriod ? currentColor : textColor}
        fontSize={12}
        fontWeight={isCurrentTickPeriod ? 500 : 400}
      >
        {formattedDate}
      </text>
    </g>
  );
};
