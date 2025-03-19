import React, { useState, useMemo, useEffect } from 'react';
import { Select, Loading } from 'components/forms';
import { Column, DataTable } from 'components/DataTable/DataTable';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import { UserChip } from 'components/features';
import { Link } from 'react-router-dom';
import { useTeamMemberActivity, useTeamKPI } from 'globals/hooks/useTeamChart';
import { KPICard } from '../KPICard/KPICard';
import { TeamMemberStats } from 'globals/services/teamChartService';
import { TeamTimeAndCostChart } from '../TeamTimeAndCostChart';
import { TimeRatioChart } from '../TimeRatioChart';
import { ParticipantsDistributionChart } from '../ParticipantsDistributionChart';
import { PageContainer, PageHeader } from 'components';

import styles from './AnalyticsPage.module.scss';
import kpiStyles from '../KPICard/KPICard.module.scss';

const dateRangeOptions = [
  { label: 'Last 7 days', value: 7 },
  { label: 'Last 14 days', value: 14 },
  { label: 'Last 30 days', value: 30 },
  { label: 'Last 60 days', value: 60 },
  { label: 'Last 90 days', value: 90 },
  { label: 'Last 180 days', value: 180 },
  { label: 'Last 365 days', value: 365 },
];

const insightOptions: { label: string; value: 'mostActive' | 'leastActive' }[] =
  [
    { label: 'Most active attendees', value: 'mostActive' },
    { label: 'Least active attendees', value: 'leastActive' },
  ];

const AnalyticsPage = (): JSX.Element => {
  const [selectedTeam, setSelectedTeam] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [dateRange, setDateRange] = useState(dateRangeOptions[2]);
  const [insightType, setInsightType] = useState(insightOptions[0]);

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

    const days = dateRange.value;
    startDate.setDate(startDate.getDate() - days);

    return {
      start_date: startDate.toISOString().split('T')[0],
      end_date: endDate.toISOString().split('T')[0],
    };
  }, [dateRange]);

  const memberActivityQuery = useTeamMemberActivity({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const kpiQuery = useTeamKPI({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const isPending = [memberActivityQuery, kpiQuery].some((q) => {
    return q.isPending;
  });

  const attendeeColumns: Column<TeamMemberStats>[] = [
    {
      key: 'name',
      header: 'Name',
      align: 'left',
      render: (_, attendee) => (
        <UserChip
          userName={attendee.name}
          userPic={attendee.photo_url}
          email={attendee.email}
        />
      ),
    },
    {
      key: 'time_on_meetings',
      header: 'Time on meetings',
      align: 'left',
    },
    {
      key: 'ratio',
      header: 'Meetings time ratio',
      align: 'left',
    },
  ];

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
            />
          </div>
          <div className={styles.filterItem}>
            <Select
              options={dateRangeOptions}
              value={dateRange}
              onChange={setDateRange}
              menuPlacement="bottom"
              menuPosition="fixed"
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

            <div className={styles.insights}>
              <div className={styles.insightsHeader}>
                <h3>Insights:</h3>
                <Select
                  options={insightOptions}
                  value={insightType}
                  onChange={setInsightType}
                  menuPlacement="bottom"
                  menuPosition="fixed"
                />
              </div>

              <DataTable
                data={memberActivityQuery.data || []}
                columns={attendeeColumns}
                isLoading={memberActivityQuery.isPending}
                border={false}
              />
            </div>
          </>
        )}
      </PageContainer>
    </>
  );
};

export default AnalyticsPage;
