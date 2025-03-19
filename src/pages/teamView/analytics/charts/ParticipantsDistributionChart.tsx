import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { Select } from 'components/forms';
import { useTeamParticipantsDistribution } from 'globals/hooks/useTeamChart';
import {
  groupDataByPeriod,
  getCurrentPeriodDate,
  createCustomXAxisTick,
  periodOptions,
} from 'pages/teamView/analytics/charts/chartHelpers';
import { ChartTooltip } from 'pages/teamView/analytics/ChartTooltip/ChartTooltip';
import { PeriodType } from 'globals/services/teamChartService';

import styles from '../AnalyticsPage.module.scss';

const chartColors = {
  current: '#000000',
  text: '#919191',
  lines: '#cacacc',
  '1:1': '#264753',
  '3-5': '#299d90',
  '6+': '#e9c469',
  cursorFill: 'rgba(0, 0, 0, 0.05)',
};

type ParticipantsDistributionChartProps = {
  teamId: number;
  dateParams: {
    start_date: string;
    end_date: string;
  };
  chartPeriod: { label: string; value: PeriodType };
  setChartPeriod: (period: { label: string; value: PeriodType }) => void;
};

export const ParticipantsDistributionChart = ({
  teamId,
  dateParams,
  chartPeriod,
  setChartPeriod,
}: ParticipantsDistributionChartProps) => {
  const participantsDistributionQuery = useTeamParticipantsDistribution({
    team_id: teamId,
    ...dateParams,
    type: chartPeriod.value,
  });

  const groupedData = useMemo(() => {
    return groupDataByPeriod(
      participantsDistributionQuery.data || [],
      chartPeriod.value,
      ['1:1', '3-5', '6+'],
      [],
    );
  }, [participantsDistributionQuery.data, chartPeriod.value]);

  const currentPeriodDate = useMemo(
    () => getCurrentPeriodDate(groupedData || [], chartPeriod.value),
    [groupedData, chartPeriod.value],
  );

  const CustomXAxisTick = useMemo(
    () =>
      createCustomXAxisTick(
        chartPeriod.value,
        chartColors.text,
        chartColors.current,
      ),
    [chartPeriod.value],
  );

  return (
    <div className={styles.smallChart}>
      <div className={styles.chartHeader}>
        <h3>Meetings by Participants</h3>
        <div className={styles.chartLegendContainer}>
          <div className={styles.chartLegend}>
            <div className={styles.legendItem}>
              <div className={`${styles.legendDot} ${styles.oneToOne}`}></div>
              <span>1:1</span>
            </div>
            <div className={styles.legendItem}>
              <div
                className={`${styles.legendDot} ${styles.threeToFive}`}
              ></div>
              <span>3-5</span>
            </div>
            <div className={styles.legendItem}>
              <div className={`${styles.legendDot} ${styles.sixPlus}`}></div>
              <span>6+</span>
            </div>
          </div>
          <Select
            options={periodOptions}
            value={chartPeriod}
            onChange={setChartPeriod}
            menuPlacement="bottom"
            menuPosition="fixed"
            isSearchable={false}
          />
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          data={groupedData || []}
          margin={{ right: 10, bottom: 10 }}
          barSize={17}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="date"
            tick={<CustomXAxisTick />}
            axisLine={{ stroke: chartColors.lines }}
            tickLine={{ stroke: chartColors.lines }}
            height={28}
          />
          <YAxis
            tick={{ fontSize: 12, fill: chartColors.text }}
            axisLine={false}
            tickLine={{ stroke: chartColors.lines }}
            width={42}
          />
          <Tooltip
            content={<ChartTooltip periodType={chartPeriod.value} />}
            cursor={{ fill: chartColors.cursorFill }}
          />
          {currentPeriodDate && (
            <ReferenceLine
              x={currentPeriodDate}
              stroke={chartColors.lines}
              strokeWidth={1}
            />
          )}
          <Bar
            dataKey="1:1"
            stackId="a"
            fill={chartColors['1:1']}
            radius={[2, 2, 0, 0]}
          />
          <Bar
            dataKey="3-5"
            stackId="a"
            fill={chartColors['3-5']}
            radius={[2, 2, 0, 0]}
          />
          <Bar
            dataKey="6+"
            stackId="a"
            fill={chartColors['6+']}
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
