import React, { useEffect, useState } from 'react';
import { StackedBarChart, Icon } from 'components/forms';
import { formatDate } from 'globals/utils/date';
import { isWithinInterval, parse, endOfDay } from 'date-fns';
import { useTeamChart } from 'globals/hooks/useTeamChart';
import { PlotData } from 'globals/services/teamChartService';

import styles from './PlotsContainer.module.scss';

type PlotsContainerProps = {
  selMember: string;
  startDate: string;
  endDate: string;
  typeView: string;
};

type BarConfig = {
  dataKey: string;
  fill: string;
};

const CHART_COLORS = {
  RECURRING: '#165DFF',
  ONE_TIME: '#14C9C9',
} as const;

const PlotsContainer = ({
  selMember,
  startDate,
  endDate,
  typeView,
}: PlotsContainerProps) => {
  const [activeLabel, setActiveLabel] = useState<string>('');

  const { data: plotData = [] } = useTeamChart({
    start_date: startDate,
    end_date: endDate,
    type: typeView,
  });

  useEffect(() => {
    const findActiveLabel = (): void => {
      let activeEntry = '';
      const today = new Date();
      if (typeView === 'day') {
        activeEntry = formatDate(today, 'MMM d');
      } else if (typeView === 'week') {
        const active = plotData.find((item: PlotData) => {
          const [start, end] = item.Date.split(' - ');
          if (start && end) {
            const weekStart = parse(start, 'MMM dd', new Date());
            const weekEndDate = parse(end, 'MMM dd', new Date());
            const weekEnd = endOfDay(weekEndDate);
            return isWithinInterval(today, {
              start: weekStart,
              end: weekEnd,
            });
          }
          return false;
        });
        activeEntry = active ? active.Date : '';
      }
      setActiveLabel(activeEntry);
    };
    findActiveLabel();
  }, [plotData, typeView]);

  const barConfig: BarConfig[] = [
    { dataKey: 'Recurring', fill: CHART_COLORS.RECURRING },
    { dataKey: 'One-time', fill: CHART_COLORS.ONE_TIME },
  ];

  const plotName = (
    <>
      <div className={styles.plotName}>Meetings Cost</div>
      <div className={styles.labelIcon}>
        <Icon name="dollar-icon" size={20} />
      </div>
    </>
  );

  return (
    <div className={styles.container}>
      {[...Array(4)].map((_, index) => (
        <StackedBarChart
          key={index}
          title={plotName}
          data={plotData}
          xAxisKey="Date"
          bars={barConfig}
          activeXAxisLabel={activeLabel}
        />
      ))}
    </div>
  );
};

export default PlotsContainer;
