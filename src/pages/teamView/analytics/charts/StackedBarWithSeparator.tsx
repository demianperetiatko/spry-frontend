import React from 'react';

type BarShapeProps = {
  fill: string;
  x: number;
  y: number;
  width: number;
  height: number;
  payload: Record<string, number>;
};

type ChartCategory = {
  label: string;
  value: string;
  shouldShow: () => boolean;
};

type StackedBarWithSeparatorProps = {
  visibleBarCategories: ChartCategory[];
  index: number;
  separatorColor: string;
};

export const StackedBarWithSeparator = ({
  visibleBarCategories,
  index,
  separatorColor,
}: StackedBarWithSeparatorProps) => {
  return (props: BarShapeProps) => {
    const { fill, x, y, width, height, payload } = props;
    const isTopSegment = index === visibleBarCategories.length - 1;

    if (!payload) {
      return (
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill={fill}
          rx={isTopSegment ? 2 : 0}
          ry={isTopSegment ? 2 : 0}
        />
      );
    }

    const nonEmptySegmentsCount = visibleBarCategories.filter(
      (category) => payload[category.value] > 0,
    ).length;

    const needsBottomSeparator = nonEmptySegmentsCount > 1 && index > 0;

    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill={fill}
          rx={isTopSegment ? 2 : 0}
          ry={isTopSegment ? 2 : 0}
        />
        {needsBottomSeparator && (
          <rect
            x={x}
            y={y + height - 2}
            width={width}
            height={2}
            fill={separatorColor}
          />
        )}
      </g>
    );
  };
};
