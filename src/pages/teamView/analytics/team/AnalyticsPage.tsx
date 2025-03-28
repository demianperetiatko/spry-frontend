import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Select, Button, type SelectOption } from 'components/forms';
import { DatePicker, Tooltip } from 'components';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import { Link } from 'react-router-dom';
import {
  useTeamKPI,
  useTeamTimeAndCost,
  useTeamTimeRatio,
  useTeamParticipantsDistribution,
  useTeamMemberActivity,
} from 'globals/hooks/useTeamChart';
import { KPICard } from '../KPICard/KPICard';
import {
  TeamInsightType,
  TeamSortType,
  TeamPeriodType,
  TeamParticipantDistributionData,
} from 'globals/services/teamChartService';
import { TeamTimeAndCostChart } from '../charts/TimeAndCostChart';
import { TimeRatioChart } from '../charts/TimeRatioChart';
import { ParticipantsDistributionChart } from '../charts/ParticipantsDistributionChart';
import { PageContainer, PageHeader } from 'components';
import { TeamInsights } from './TeamInsights/TeamInsights';
import { periodOptions } from '../charts/chartHelpers';
import { useUpdatingToastSequentially } from 'globals/hooks/useUpdatingToastSequentially';

import styles from './AnalyticsPage.module.scss';
import kpiStyles from '../KPICard/KPICard.module.scss';
import { Tabs } from 'components/navigation';
import {
  dateRangeOptions,
  formatDate,
  getDateParams,
} from '../dateRangeHelpers';

const AnalyticsPage = (): JSX.Element => {
  const [selectedTeam, setSelectedTeam] = useState<SelectOption<number> | null>(
    null,
  );
  const [dateRange, setDateRange] = useState<SelectOption<number | string>>(
    dateRangeOptions[0].options[1],
  );
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [timeAndCostChartPeriod, setTimeAndCostChartPeriod] = useState<
    SelectOption<TeamPeriodType>
  >(periodOptions[0]);

  const [timeRatioChartPeriod, setTimeRatioChartPeriod] = useState<
    SelectOption<TeamPeriodType>
  >(periodOptions[0]);

  const [participantsChartPeriod, setParticipantsChartPeriod] = useState<
    SelectOption<TeamPeriodType>
  >(periodOptions[0]);

  const [insightType, setInsightType] = useState<TeamInsightType>('attendees');
  const [sortType, setSortType] = useState<TeamSortType>('mostActive');
  const [activeChartTab, setActiveChartTab] = useState<'time' | 'cost'>('time');

  const { teamsListQuery } = useTeamsList();
  const { data: teamsList = [] } = teamsListQuery;

  const isInitialLoadRef = useRef(true);

  useEffect(() => {
    if (teamsList[0] && !selectedTeam) {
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
    return getDateParams(dateRange, startDate, endDate);
  }, [dateRange, startDate, endDate]);

  const teamKpiQuery = useTeamKPI({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const timeAndCostQuery = useTeamTimeAndCost({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const teamTimeRatioQuery = useTeamTimeRatio({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const teamParticipantsDistributionQuery = useTeamParticipantsDistribution({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const teamMemberActivityQuery = useTeamMemberActivity({
    team_id: selectedTeam?.value,
    insight_type: insightType,
    sort_type: sortType,
    ...dateParams,
  });

  const isPending = [
    teamsListQuery.isPending,
    teamKpiQuery.isPending,
    timeAndCostQuery.isPending,
    teamTimeRatioQuery.isPending,
    teamParticipantsDistributionQuery.isPending,
    teamMemberActivityQuery.isPending,
  ].some((isPending) => isPending);

  const { showToasts } = useUpdatingToastSequentially(
    [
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
    ],
    {
      autoClose: 1500,
      isCompleted: !isPending,
    },
  );

  useEffect(() => {
    if (isPending && isInitialLoadRef.current) {
      showToasts();
      isInitialLoadRef.current = false;
    }
  }, [isPending, showToasts]);

  const handleTeamChange = (newTeam: SelectOption<number> | null) => {
    setSelectedTeam(newTeam);
    if (newTeam) {
      showToasts();
    }
  };

  const handleDateRangeChange = (
    newDateRange: SelectOption<number | string>,
  ) => {
    if (newDateRange.value === 'custom') {
      setShowDatePicker(true);
      return;
    }

    setDateRange(newDateRange);
    showToasts();
  };

  const handleCustomDateApply = (start: Date, end: Date) => {
    setStartDate(start);
    setEndDate(end);
    setShowDatePicker(false);
    setDateRange({
      label: `${formatDate(start)} - ${formatDate(end)}`,
      value: 'custom',
    });
    showToasts();
  };

  const handleRefresh = () => {
    teamsListQuery.refetch();
    teamKpiQuery.refetch();
    timeAndCostQuery.refetch();
    teamTimeRatioQuery.refetch();
    teamParticipantsDistributionQuery.refetch();
    teamMemberActivityQuery.refetch();
    showToasts();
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
              disabled={isPending}
            />
          </Tooltip>
        }
      />
      <PageContainer>
        <div className={styles.filterRow}>
          <div className={styles.teamSelect}>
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
          <div className={styles.datePickerSelect}>
            <Select
              options={dateRangeOptions}
              value={dateRange}
              onChange={handleDateRangeChange}
              menuPlacement="bottom"
              menuPosition="fixed"
              formatGroupLabel={() => null}
              isSearchable={false}
              styles={{
                menu: (base) => ({
                  ...base,
                  width: '226px',
                }),
                menuList: (base) => ({
                  ...base,
                  maxHeight: '386px',
                }),
              }}
            />
            {showDatePicker && (
              <div className={styles.datePickerWrapper}>
                <DatePicker
                  onApply={handleCustomDateApply}
                  onCancel={() => setShowDatePicker(false)}
                  initialStartDate={startDate ?? new Date()}
                  initialEndDate={endDate ?? new Date()}
                />
              </div>
            )}
          </div>
        </div>

        {!selectedTeam ? (
          <div className={styles.emptyState}>
            <p>No team to view analytics</p>
          </div>
        ) : (
          <>
            <div className={styles.kpiGrid}>
              {(teamKpiQuery.data || []).map((kpi) => (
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
                data={timeAndCostQuery.data || []}
                barChartCategories={[
                  {
                    label: 'Recurring',
                    value: 'recurring',
                    shouldShow: () => true,
                  },
                  {
                    label: 'One time',
                    value: 'one-time',
                    shouldShow: () => true,
                  },
                ]}
                lineChartCategories={[
                  {
                    label: 'Avg. time per member',
                    value: 'avgTimePerMember',
                    shouldShow: () => activeChartTab === 'time',
                  },
                  {
                    label: 'Avg. cost per member',
                    value: 'avgCostPerMember',
                    shouldShow: () => activeChartTab === 'cost',
                  },
                ]}
                leftAxisFormatter={(value: number) =>
                  `${activeChartTab === 'cost' ? `$${value}` : `${value}h`}`
                }
                rightAxisFormatter={(value: number) => `${value}h`}
                chartPeriod={timeAndCostChartPeriod}
                setChartPeriod={setTimeAndCostChartPeriod}
                title={
                  <Tabs
                    className={styles.timeCostTabs}
                    tabs={[
                      {
                        label: 'Time',
                        onClick: () => setActiveChartTab('time'),
                        isActive: activeChartTab === 'time',
                      },
                      {
                        label: 'Cost',
                        onClick: () => setActiveChartTab('cost'),
                        isActive: activeChartTab === 'cost',
                      },
                    ]}
                  />
                }
              />
            </div>

            <div className={styles.smallChartsRow}>
              <div className={styles.smallChart}>
                <TimeRatioChart
                  data={teamTimeRatioQuery.data || []}
                  title="Avg. Meetings Time Ratio"
                  chartPeriod={timeRatioChartPeriod}
                  setChartPeriod={setTimeRatioChartPeriod}
                />
              </div>
              <div className={styles.smallChart}>
                <ParticipantsDistributionChart<TeamParticipantDistributionData>
                  data={teamParticipantsDistributionQuery.data || []}
                  title="Meetings by Participants"
                  chartPeriod={participantsChartPeriod}
                  setChartPeriod={setParticipantsChartPeriod}
                />
              </div>
            </div>

            <TeamInsights
              data={teamMemberActivityQuery.data || []}
              title="Insights:"
              insightType={insightType}
              setInsightType={setInsightType}
              sortType={sortType}
              setSortType={setSortType}
              isLoading={teamMemberActivityQuery.isPending}
            />
          </>
        )}
      </PageContainer>
    </>
  );
};

export default AnalyticsPage;
