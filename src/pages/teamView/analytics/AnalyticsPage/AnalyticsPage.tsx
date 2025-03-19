import React, { useState, useMemo, useEffect } from 'react';
import { Select, Loading } from 'components/forms';
import { Column, DataTable } from 'components/DataTable/DataTable';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import { UserChip } from 'components/features';
import { Link } from 'react-router-dom';
import { useTeamKPI } from 'globals/hooks/useTeamChart';
import { KPICard } from '../KPICard/KPICard';
import { TeamMemberStats } from 'globals/services/teamChartService';
import { TeamTimeAndCostChart } from '../TeamTimeAndCostChart';
import { TimeRatioChart } from '../TimeRatioChart';
import { ParticipantsDistributionChart } from '../ParticipantsDistributionChart';
import { PageContainer, PageHeader } from 'components';
import { TeamInsights } from '../TeamInsights/TeamInsights';

import styles from './AnalyticsPage.module.scss';
import kpiStyles from '../KPICard/KPICard.module.scss';

const dateRangeOptions = [
  {
    options: [
      { label: 'Last 7 days', value: 7 },
      { label: 'Last 14 days', value: 14 },
      { label: 'Last 30 days', value: 30 },
      { label: 'Last 60 days', value: 60 },
      { label: 'Last 90 days', value: 90 },
      { label: 'Last 180 days', value: 180 },
      { label: 'Last 365 days', value: 365 },
    ],
  },
  {
    options: [
      { label: 'Next 7 days', value: -7 },
      { label: 'Next 14 days', value: -14 },
      { label: 'Next 30 days', value: -30 },
    ],
  },
];

const AnalyticsPage = (): JSX.Element => {
  const [selectedTeam, setSelectedTeam] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [dateRange, setDateRange] = useState(dateRangeOptions[0].options[2]);

  const { teamsListQuery } = useTeamsList();
  const { data: teamsList = [] } = teamsListQuery;

  useEffect(() => {
    if (teamsList?.[0] && !selectedTeam) {
      setSelectedTeam({
        label: teamsList[0].name,
        value: teamsList[0].id,
      });
    }
  }, [teamsList, selectedTeam]);

  const teamOptions = useMemo(() => {
    return teamsList.map((team) => ({
      label: team.name,
      value: team.id,
    }));
  }, [teamsList]);

  const dateParams = useMemo(() => {
    const endDate = new Date();
    const startDate = new Date();

    const days = Math.abs(dateRange.value);

    if (dateRange.value >= 0) {
      startDate.setDate(startDate.getDate() - days);
    } else {
      endDate.setDate(endDate.getDate() + days);
    }

    return {
      start_date: startDate.toISOString().split('T')[0],
      end_date: endDate.toISOString().split('T')[0],
    };
  }, [dateRange]);

  const kpiQuery = useTeamKPI({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const isPending = kpiQuery.isPending;

  return (
    <>
      <PageHeader title="Team" />
      <PageContainer>
        <div className={styles.filterRow}>
          <div className={styles.filterItem}>
            <Select
              options={teamOptions}
              value={selectedTeam}
              onChange={setSelectedTeam}
              placeholder="[Team name]"
              menuPlacement="bottom"
              menuPosition="fixed"
              isSearchable={false}
            />
          </div>
          <div className={styles.filterItem}>
            <Select
              options={dateRangeOptions}
              value={dateRange}
              onChange={setDateRange}
              menuPlacement="bottom"
              menuPosition="fixed"
              formatGroupLabel={() => null}
              isSearchable={false}
            />
          </div>
        </div>

        {!selectedTeam ? (
          <div className={styles.emptyState}>
            <p>No team to view analytics</p>
          </div>
        ) : isPending ? (
          <Loading isLoading overlay={false} />
        ) : (
          <>
            <div className={styles.kpiGrid}>
              {(kpiQuery.data || []).map((kpi) => (
                <KPICard
                  key={kpi.name}
                  title={kpi.title}
                  value={kpi.value}
                  change={kpi.change}
                />
              ))}
              <div
                className={`${kpiStyles.kpiCard} ${kpiStyles.kpiCardMoreKPI} `}
              >
                <div
                  className={`${kpiStyles.kpiCardTitle} ${kpiStyles.kpiCardTitleMoreKPI}`}
                >
                  Need more KPI? Contact us by{' '}
                  <Link to="mailto:email@email.com">email@email.com</Link>
                </div>
              </div>
            </div>

            <TeamTimeAndCostChart
              teamId={selectedTeam.value}
              dateParams={dateParams}
            />

            <div className={styles.smallChartsRow}>
              <TimeRatioChart
                teamId={selectedTeam.value}
                dateParams={dateParams}
              />

              <ParticipantsDistributionChart
                teamId={selectedTeam.value}
                dateParams={dateParams}
              />
            </div>

            <TeamInsights teamId={selectedTeam.value} dateParams={dateParams} />
          </>
        )}
      </PageContainer>
    </>
  );
};

export default AnalyticsPage;
