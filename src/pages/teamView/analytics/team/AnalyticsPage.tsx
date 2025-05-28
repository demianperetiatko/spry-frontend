import React, { useState, useMemo, useEffect } from 'react';
import { Select, Button, type SelectOptionProps } from 'components/forms';
import { DatePicker, Tooltip } from 'components';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import { Link } from 'react-router-dom';
import {
  useTeamKPI,
  useTeamTimeAndCost,
  useTeamParticipantsDistribution,
  useTeamMemberActivity,
  useTeamChartsRefresh,
  useTeamMeetingsByParticipants,
  useTeamProductivity,
} from 'globals/hooks/useTeamChart';
import { ProductivityChart } from '../productivity/ProductivityChart/ProductivityChart';
import { KPICard } from '../KPICard/KPICard';
import {
  PeriodType,
  TeamInsightType,
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightCollaboration,
  TeamInsightRecurringMeetings,
} from 'globals/services/teamChartServiceTypes';
import { TeamTimeAndCostChart } from '../charts/TimeAndCostChart';
import { PageContainer, PageHeader } from 'components';
import { TeamInsights } from './TeamInsights/TeamInsights';
import { periodOptions } from '../charts/chartHelpers';
import {
  ToastConfig,
  useUpdatingToastSequentially,
} from 'globals/hooks/useUpdatingToastSequentially';
import {
  dateRangeOptions,
  formatDate,
  getDateParams,
} from '../dateRangeHelpers';

import styles from './AnalyticsPage.module.scss';
import kpiStyles from '../KPICard/KPICard.module.scss';
import { Tabs } from 'components/navigation';
import { ParticipantsDistributionPieChart } from '../charts/ParticipantsDistributionPieChart';
import { MeetingsByParticipantsPieChart } from '../charts/MeetingsByParticipantsPieChart';
import { SortDirection } from 'components/DataTable/useSortedData';
import { KeyPath } from 'components/DataTable/DataTable';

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
  const [selectedTeam, setSelectedTeam] =
    useState<SelectOptionProps<number> | null>(null);
  const [dateRange, setDateRange] = useState<
    SelectOptionProps<number | string>
  >(dateRangeOptions[0].options[1]);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [timeAndCostChartPeriod, setTimeAndCostChartPeriod] = useState<
    SelectOptionProps<PeriodType>
  >(periodOptions[0]);

  const [insightType, setInsightType] = useState<TeamInsightType>('attendees');
  const [sortConfig, setSortConfig] = useState<{
    key:
      | KeyPath<TeamInsightAttendees>
      | KeyPath<TeamInsightOrganizers>
      | KeyPath<TeamInsightCollaboration>
      | KeyPath<TeamInsightRecurringMeetings>;
    direction: SortDirection;
  }>({
    key: 'time',
    direction: 'desc',
  });
  const [activeChartTab, setActiveChartTab] = useState<'time' | 'cost'>('time');

  const { teamsListQuery } = useTeamsList();
  const { data: teamsList = [] } = teamsListQuery;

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
    type: activeChartTab === 'time' ? 'time' : 'cost',
    ...dateParams,
  });

  const teamProductivityQuery = useTeamProductivity({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const teamParticipantsDistributionQuery = useTeamParticipantsDistribution({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const teamMeetingsByParticipantsQuery = useTeamMeetingsByParticipants({
    team_id: selectedTeam?.value,
    ...dateParams,
  });

  const teamActivityQuery = useTeamMemberActivity({
    team_id: selectedTeam?.value,
    type: insightType,
    sort_by: sortConfig.key,
    sort_order: sortConfig.direction || 'desc',
    ...dateParams,
  });

  const isFetching = [
    teamsListQuery.isFetching && !teamsListQuery.isLoading,
    teamKpiQuery.isFetching,
    timeAndCostQuery.isFetching,
    teamParticipantsDistributionQuery.isFetching,
    teamActivityQuery.isFetching,
    teamProductivityQuery.isFetching,
  ].some(Boolean);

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

  useEffect(() => {
    if (isFetching) {
      showToasts();
    }
  }, [isFetching, showToasts]);

  const handleTeamChange = (newTeam: SelectOptionProps<number> | null) => {
    setSelectedTeam(newTeam);
  };

  const handleDateRangeChange = (
    newDateRange: SelectOptionProps<number | string>,
  ) => {
    if (newDateRange.value === 'custom') {
      setShowDatePicker(true);
      return;
    }

    setDateRange(newDateRange);
  };

  const handleCustomDateApply = (start: Date, end: Date) => {
    setStartDate(start);
    setEndDate(end);
    setShowDatePicker(false);
    setDateRange({
      label: `${formatDate(start)} - ${formatDate(end)}`,
      value: 'custom',
    });
  };
  const { refreshAllTeamCharts } = useTeamChartsRefresh();

  const handleRefresh = () => {
    teamsListQuery.refetch();
    refreshAllTeamCharts();
  };

  const handleTypeChange = (type: TeamInsightType) => {
    setInsightType(type);
    // Set default sort key based on insight type
    switch (type) {
      case 'attendees':
        setSortConfig({ key: 'time', direction: 'desc' });
        break;
      case 'organizers':
        setSortConfig({ key: 'count', direction: 'desc' });
        break;
      case 'teams_collab':
        setSortConfig({ key: 'collab_time', direction: 'desc' });
        break;
      case 'recurring_meetings':
        setSortConfig({ key: 'total_time', direction: 'desc' });
        break;
    }
  };

  const handleSortChange = (
    key:
      | KeyPath<TeamInsightAttendees>
      | KeyPath<TeamInsightOrganizers>
      | KeyPath<TeamInsightCollaboration>
      | KeyPath<TeamInsightRecurringMeetings>,
    direction: SortDirection,
  ) => {
    setSortConfig((current) => {
      // If clicking on a different column, start with ascending sort
      if (current.key !== key) {
        return { key, direction: 'asc' };
      }

      const nextDirection = current.direction === 'asc' ? 'desc' : 'asc';

      return {
        key,
        direction: nextDirection,
      };
    });
  };

  return (
    <>
      <PageHeader
        title="Organization"
        actions={
          <div className={styles.headerActions}>
            <Tooltip overlay="Refresh data">
              <Button
                variant="secondary"
                onClick={handleRefresh}
                icon={'RiLoopRightLine'}
                aria-label="Refresh data"
                disabled={isFetching}
              />
            </Tooltip>
          </div>
        }
        className={styles.pageHeader}
      />
      <PageContainer className={styles.pageContainer}>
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
              {teamKpiQuery.isFetching
                ? Array(5)
                    .fill({})
                    .map((_, index) => (
                      <KPICard key={`skeleton-${index}`} isLoading={true} />
                    ))
                : (teamKpiQuery.data || [])
                    .slice(0, 5)
                    .map((kpi) => (
                      <KPICard
                        key={kpi.name}
                        title={kpi.title}
                        value={kpi.value}
                        change={kpi.change}
                        isLoading={false}
                        isTreatedAsPositive={kpi.positive}
                      />
                    ))}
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
                    value: 'one_time',
                    shouldShow: () => true,
                  },
                ]}
                lineChartCategories={[
                  {
                    label: 'Meeting time ratio',
                    value: 'ratio',
                    shouldShow: () => activeChartTab === 'time',
                  },
                  {
                    label: 'Meeting cost ratio',
                    value: 'ratio',
                    shouldShow: () => activeChartTab === 'cost',
                  },
                ]}
                leftAxisFormatter={(value: number) =>
                  `${activeChartTab === 'cost' ? `$${value}` : `${value}h`}`
                }
                rightAxisFormatter={(value: number) => `${value}%`}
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
                <div className={styles.kpiGrid}>
                  {teamKpiQuery.isFetching
                    ? Array(2)
                        .fill(0)
                        .map((_, index) => (
                          <KPICard
                            key={`skeleton-small-${index}`}
                            title=""
                            value=""
                            isLoading={true}
                          />
                        ))
                    : (teamKpiQuery.data || [])
                        .slice(-2)
                        .map((kpi) => (
                          <KPICard
                            key={kpi.name}
                            title={kpi.title}
                            value={kpi.value}
                            change={kpi.change}
                            isLoading={false}
                          />
                        ))}
                </div>
              </div>
              <div className={styles.smallChart}>
                <MeetingsByParticipantsPieChart
                  data={(teamMeetingsByParticipantsQuery.data as any) || []}
                  title="Meetings by Participants"
                />
              </div>
              <div className={styles.smallChart}>
                <ParticipantsDistributionPieChart
                  data={(teamParticipantsDistributionQuery.data as any) || []}
                  title="Meetings Distribution"
                />
              </div>
            </div>
            <div className={styles.mainChart}>
              <ProductivityChart
                data={teamProductivityQuery.data}
                isLoading={teamProductivityQuery.isPending}
              />
            </div>
            <TeamInsights
              data={teamActivityQuery.data || []}
              insightType={insightType}
              setInsightType={handleTypeChange}
              sortConfig={sortConfig}
              onSort={handleSortChange}
              isLoading={teamActivityQuery.isPending}
            />
            <div
              className={`${kpiStyles.kpiCard} ${kpiStyles.kpiCardMoreKPI} `}
            >
              <div
                className={`${kpiStyles.kpiCardTitle} ${kpiStyles.kpiCardTitleMoreKPI}`}
              >
                Need more analytics? Contact us by{' '}
                <Link to="mailto:email@email.com">email@email.com</Link>
              </div>
            </div>
          </>
        )}
      </PageContainer>
    </>
  );
};

export default AnalyticsPage;
