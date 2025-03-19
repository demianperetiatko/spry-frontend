import React, { useMemo, useState } from 'react';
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
} from 'pages/teamView/analytics/chartHelpers';
import { ChartTooltip } from 'pages/teamView/analytics/ChartTooltip/ChartTooltip';

import styles from './AnalyticsPage/AnalyticsPage.module.scss';

const chartColors = {
  current: '#000000',
  text: '#919191',
  lines: '#cacacc',
  '1:1': '#264753',
  '3-5': '#299d90',
  '6+': '#e9c469',
  cursorFill: 'rgba(0, 0, 0, 0.05)',
};

const periodOptions: {
  label: string;
  value: 'daily' | 'weekly' | 'monthly';
}[] = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
];

type ParticipantsDistributionChartProps = {
  teamId: number;
  dateParams: {
    start_date: string;
    end_date: string;
  };
};

export const ParticipantsDistributionChart = ({
  teamId,
  dateParams,
}: ParticipantsDistributionChartProps) => {
  const [participantsPeriod, setParticipantsPeriod] = useState(
    periodOptions[1],
  );

  const participantsDistributionQuery = useTeamParticipantsDistribution({
    team_id: teamId,
    ...dateParams,
    type: participantsPeriod.value,
  });

  const groupedData = useMemo(() => {
    return groupDataByPeriod(
      participantsDistributionQuery.data || [],
      participantsPeriod.value,
      ['1:1', '3-5', '6+'],
      [],
    );
  }, [participantsDistributionQuery.data, participantsPeriod.value]);

  const currentPeriodDate = useMemo(
    () => getCurrentPeriodDate(groupedData || [], participantsPeriod.value),
    [groupedData, participantsPeriod.value],
  );

  const CustomXAxisTick = useMemo(
    () =>
      createCustomXAxisTick(
        participantsPeriod.value,
        chartColors.text,
        chartColors.current,
      ),
    [participantsPeriod.value],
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
            value={participantsPeriod}
            onChange={setParticipantsPeriod}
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
            content={
              <ChartTooltip
                periodType={
                  participantsPeriod.value as 'daily' | 'weekly' | 'monthly'
                }
              />
            }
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
