import React, { useState, useMemo, useEffect } from 'react';
import { Select, Button } from 'components/forms';
import { Tooltip } from 'components';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import { Link } from 'react-router-dom';
import {
  useTeamKPI,
  useTeamTimeAndCost,
  useTeamTimeRatio,
  useTeamParticipantsDistribution,
  useTeamMemberActivity,
  useTeamChartsRefresh,
} from 'globals/hooks/useTeamChart';
import { KPICard } from './KPICard/KPICard';
import {
  InsightType,
  SortType,
  PeriodType,
} from 'globals/services/teamChartServiceTypes';
import { TeamTimeAndCostChart } from './charts/TimeAndCostChart/TimeAndCostChart';
import { TimeRatioChart } from './charts/TimeRatioChart';
import { ParticipantsDistributionChart } from './charts/ParticipantsDistributionChart';
import { PageContainer, PageHeader } from 'components';
import { TeamInsights } from './TeamInsights/TeamInsights';
import { periodOptions } from './charts/chartHelpers';
import {
  ToastConfig,
  useUpdatingToastSequentially,
} from 'globals/hooks/useUpdatingToastSequentially';

import styles from './AnalyticsPage.module.scss';
import kpiStyles from './KPICard/KPICard.module.scss';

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

const toastSequence: ToastConfig[] = [
  {
    text: 'Refreshing data... This may take a few seconds.',
    type: 'info',
    delay: 0,
  },
  {
    text: 'Updating insights… Please wait.',
    type: 'info',
    delay: 1500,
  },
  {
    text: 'Data refreshed',
    type: 'success',
    delay: 3000,
  },
];

const AnalyticsPage = (): JSX.Element => {
  const [selectedTeam, setSelectedTeam] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [dateRange, setDateRange] = useState(dateRangeOptions[0].options[2]);
  const [timeAndCostChartPeriod, setTimeAndCostChartPeriod] = useState<{
    label: string;
    value: PeriodType;
  }>(periodOptions[1]);

  const [timeRatioChartPeriod, setTimeRatioChartPeriod] = useState<{
    label: string;
    value: PeriodType;
  }>(periodOptions[1]);

  const [participantsChartPeriod, setParticipantsChartPeriod] = useState<{
    label: string;
    value: PeriodType;
  }>(periodOptions[1]);

  const [insightType, setInsightType] = useState<InsightType>('attendees');
  const [sortType, setSortType] = useState<SortType>('mostActive');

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

  const timeAndCostQuery = useTeamTimeAndCost({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const timeRatioQuery = useTeamTimeRatio({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const participantsDistributionQuery = useTeamParticipantsDistribution({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const memberActivityQuery = useTeamMemberActivity({
    team_id: selectedTeam?.value,
    insight_type: insightType,
    sort_type: sortType,
    ...dateParams,
  });

  const isFetching = [
    teamsListQuery.isFetching,
    kpiQuery.isFetching,
    timeAndCostQuery.isFetching,
    timeRatioQuery.isFetching,
    participantsDistributionQuery.isFetching,
    memberActivityQuery.isFetching,
  ].some((isFetching) => isFetching);

  const toastConfig = useMemo(
    () => ({
      autoClose: 1500,
      isCompleted: !isFetching,
    }),
    [isFetching],
  );

  const { showToasts } = useUpdatingToastSequentially(
    toastSequence,
    toastConfig,
  );

  const shouldShowToast = [
    teamsListQuery.isFetching && !teamsListQuery.isLoading,
    kpiQuery.isFetching,
    timeAndCostQuery.isFetching,
    timeRatioQuery.isFetching,
    participantsDistributionQuery.isFetching,
    memberActivityQuery.isFetching,
  ].some((isFetching) => isFetching);

  useEffect(() => {
    if (shouldShowToast) {
      showToasts();
    }
  }, [shouldShowToast, showToasts]);

  const handleTeamChange = (
    newTeam: {
      label: string;
      value: number;
    } | null,
  ) => {
    setSelectedTeam(newTeam);
  };

  const handleDateRangeChange = (newDateRange: {
    label: string;
    value: number;
  }) => {
    setDateRange(newDateRange);
  };

  const { refreshAllTeamCharts } = useTeamChartsRefresh();

  const handleRefresh = () => {
    teamsListQuery.refetch();
    refreshAllTeamCharts();
  };

  return (
    <>
      <PageHeader
        title="Team"
        actions={
          <Tooltip overlay="Refresh data">
            <Button
              variant="secondary"
              onClick={handleRefresh}
              icon={'RiLoopRightLine'}
              aria-label="Refresh data"
              disabled={isFetching}
            />
          </Tooltip>
        }
      />
      <PageContainer>
        <div className={styles.filterRow}>
          <div className={styles.filterItem}>
            <Select
              options={teamOptions}
              value={selectedTeam}
              onChange={handleTeamChange}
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
              onChange={handleDateRangeChange}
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

            <div className={styles.mainChart}>
              <TeamTimeAndCostChart
                teamId={selectedTeam.value}
                dateParams={dateParams}
                chartPeriod={timeAndCostChartPeriod}
                setChartPeriod={setTimeAndCostChartPeriod}
              />
            </div>

            <div className={styles.smallChartsRow}>
              <div className={styles.smallChart}>
                <TimeRatioChart
                  teamId={selectedTeam.value}
                  dateParams={dateParams}
                  chartPeriod={timeRatioChartPeriod}
                  setChartPeriod={setTimeRatioChartPeriod}
                />
              </div>
              <div className={styles.smallChart}>
                <ParticipantsDistributionChart
                  teamId={selectedTeam.value}
                  dateParams={dateParams}
                  chartPeriod={participantsChartPeriod}
                  setChartPeriod={setParticipantsChartPeriod}
                />
              </div>
            </div>

            <TeamInsights
              teamId={selectedTeam.value}
              dateParams={dateParams}
              insightType={insightType}
              setInsightType={setInsightType}
              sortType={sortType}
              setSortType={setSortType}
            />
          </>
        )}
      </PageContainer>
    </>
  );
};

export default AnalyticsPage;
