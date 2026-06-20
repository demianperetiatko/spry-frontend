import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Button } from 'components/forms';
import { PageContainer, PageHeader, Tooltip } from 'components';
import InsightsButton from 'components/features/InsightsButton/InsightsButton';
import { useInsights } from 'globals/context/InsightsContext';
import { useContent } from 'globals/hooks/useContent';
import { AnalyticsKPIs } from './AnalyticsKPIs';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import {
  TeamInsightAttendee,
  TeamInsightCollaboration,
  TeamInsightOrganizer,
  TeamInsightRecurringMeetings,
  TeamInsightType,
  TeamProductivityParams,
} from 'globals/services/teamChartServiceTypes';
import { TeamTimeAndCostChart } from '../charts/TimeAndCostChart';
import { useMembers } from 'globals/hooks/useMembers';
import { useOrganization, usePermissions } from 'globals/hooks';
import { PERMISSIONS } from 'globals/constants/permissions';
import { formatTime } from 'globals/utils/formatTime';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { formatPercentage } from 'globals/utils/formatPercentage';
import { FeedbackButton } from 'components/features/FeedbackDialog/FeedbackButton';
import { MeetingsByParticipantsPieChart } from '../charts/MeetingsByParticipantsPieChart';
import { ParticipantsDistributionPieChart } from '../charts/ParticipantsDistributionPieChart';
import { SortDirection } from 'components/DataTable/useSortedData';
import { KeyPath } from 'components/DataTable/DataTable';
import { Tabs } from 'components/navigation';

import { useTeamAnalyticsFilters } from './hooks/useTeamAnalyticsFilters';
import { useTeamAnalyticsQueries } from './hooks/useTeamAnalyticsQueries';
import { AnalyticsFilters } from './components/AnalyticsFilters/AnalyticsFilters';
import { ProductivitySection } from './components/ProductivitySection/ProductivitySection';
import { InsightsSection } from './components/InsightsSection/InsightsSection';

import styles from './AnalyticsPage.module.scss';
import kpiStyles from 'components/features/KPICard/KPICard.module.scss';

const AnalyticsPage = (): JSX.Element => {
  const { getContent } = useContent();
  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;
  const { teamsListQuery } = useTeamsList();
  const { data: teamsList = [] } = teamsListQuery;
  const { membersList } = useMembers();
  const { data: members = [] } = membersList;
  const { hasPermission } = usePermissions();
  const { setScopeLabel, setScopeTeamId } = useInsights();

  const [activeChartTab, setActiveChartTab] = useState<'time' | 'cost'>('time');
  const [insightType, setInsightType] = useState<TeamInsightType>('attendees');
  const [orgViewType, setOrgViewType] = useState<any>(null);
  const [productivitySortBy, setProductivitySortBy] = useState<{
    sort_by: TeamProductivityParams['sort_by'];
    sort_order: TeamProductivityParams['sort_order'];
  }>({ sort_by: 'deep_work', sort_order: 'desc' });

  const [sortConfig, setSortConfig] = useState<{
    key:
      | KeyPath<TeamInsightAttendee>
      | KeyPath<TeamInsightOrganizer>
      | KeyPath<TeamInsightCollaboration>
      | KeyPath<TeamInsightRecurringMeetings>;
    direction: Exclude<SortDirection, null>;
  }>({
    key: 'time',
    direction: 'desc',
  });

  const {
    selectedTeam,
    dateRange,
    startDate,
    endDate,
    showDatePicker,
    setShowDatePicker,
    timeAndCostChartPeriod,
    setTimeAndCostChartPeriod,
    teamOptions,
    dateParams,
    handleDateRangeChange,
    handleCustomDateApply,
    handleTeamChange,
  } = useTeamAnalyticsFilters({ teamsList, members });

  useEffect(() => {
    setScopeLabel(selectedTeam?.label ?? null);
    setScopeTeamId(selectedTeam?.value ? String(selectedTeam.value) : null);
    return () => {
      setScopeLabel(null);
      setScopeTeamId(null);
    };
  }, [selectedTeam?.label, selectedTeam?.value]);

  const orgViewTypeOptions = useMemo(
    () => [
      {
        label: getContent('analytics.team.productivity.listOptions.teams'),
        value: 'teams',
      },
      {
        label: getContent('analytics.team.productivity.listOptions.members'),
        value: 'members',
      },
    ],
    [getContent],
  );

  const productivitySortOptions = useMemo(
    () => [
      {
        label: getContent(
          'analytics.team.productivity.sortOptions.mostDeepWork',
        ),
        value: { sort_by: 'deep_work', sort_order: 'desc' },
      },
      {
        label: getContent(
          'analytics.team.productivity.sortOptions.leastDeepWork',
        ),
        value: { sort_by: 'deep_work', sort_order: 'asc' },
      },
      {
        label: getContent(
          'analytics.team.productivity.sortOptions.mostMeetingsTime',
        ),
        value: { sort_by: 'meetings_time', sort_order: 'desc' },
      },
      {
        label: getContent(
          'analytics.team.productivity.sortOptions.leastMeetingsTime',
        ),
        value: { sort_by: 'meetings_time', sort_order: 'asc' },
      },
    ],
    [getContent],
  );

  const currentOrgViewType = orgViewType || orgViewTypeOptions[1];

  const {
    teamKpiQuery,
    timeAndCostQuery,
    teamProductivityQuery,
    teamParticipantsDistributionQuery,
    teamMeetingsByParticipantsQuery,
    teamActivityQuery,
    isFetching,
    handleRefresh,
  } = useTeamAnalyticsQueries({
    teamId: selectedTeam?.value,
    dateParams,
    activeChartTab,
    orgViewType: currentOrgViewType.value,
    productivitySortBy,
    insightType,
    sortConfig,
  });

  useEffect(() => {
    if (!hasPermission(PERMISSIONS.FINANCE_VIEW) && activeChartTab === 'cost') {
      setActiveChartTab('time');
    }
  }, [hasPermission, activeChartTab]);

  const handleOrgViewTypeChange = useCallback((newValue: any) => {
    if (newValue) {
      setOrgViewType(newValue);
    }
  }, []);

  const handleProductivitySortChange = useCallback((newValue: any) => {
    if (newValue) {
      setProductivitySortBy(newValue.value);
    }
  }, []);

  const handleTypeChange = (type: TeamInsightType) => {
    setInsightType(type);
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

  const handleSortChange = (key: any, direction: SortDirection) => {
    setSortConfig((current) => {
      if (current.key !== key) {
        return { key, direction: 'asc' };
      }
      const nextDirection = current.direction === 'asc' ? 'desc' : 'asc';
      return { key, direction: nextDirection };
    });
  };

  return (
    <>
      <PageHeader
        title={getContent('analytics.team.title')}
        actions={
          <div className={styles.headerActions}>
            <InsightsButton />
            <Tooltip overlay={getContent('analytics.team.refreshTooltip')}>
              <Button
                variant="tertiary"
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
        <AnalyticsFilters
          teamOptions={teamOptions}
          selectedTeam={selectedTeam}
          onTeamChange={handleTeamChange}
          dateRange={dateRange}
          onDateRangeChange={handleDateRangeChange}
          showDatePicker={showDatePicker}
          onCustomDateApply={handleCustomDateApply}
          onDatePickerCancel={() => setShowDatePicker(false)}
          startDate={startDate}
          endDate={endDate}
        />

        <>
          <AnalyticsKPIs
            data={teamKpiQuery.data}
            isFetching={teamKpiQuery.isFetching}
            hasFinanceView={hasPermission(PERMISSIONS.FINANCE_VIEW)}
            currencyCode={costSettingsData?.currency_code}
          />

          <div className={styles.mainChart}>
            <TeamTimeAndCostChart
              data={timeAndCostQuery.data || []}
              barChartCategories={[
                {
                  label: getContent('analytics.team.charts.recurring'),
                  value: 'recurring',
                  key: 'recurring',
                  shouldShow: () => true,
                },
                {
                  label: getContent('analytics.team.charts.oneTime'),
                  value: 'one_time',
                  key: 'one_time',
                  shouldShow: () => true,
                },
              ]}
              lineChartCategories={[
                {
                  label: getContent('analytics.team.charts.ratio'),
                  value: 'ratio',
                  key: 'meetings_time_ratio',
                  shouldShow: () => activeChartTab === 'time',
                },
              ]}
              leftAxisFormatter={(value: number) =>
                `${activeChartTab === 'cost' ? formatCurrency(value, costSettingsData?.currency_code) : formatTime(+value)}`
              }
              rightAxisFormatter={(value: number) => formatPercentage(value)}
              chartPeriod={timeAndCostChartPeriod}
              setChartPeriod={setTimeAndCostChartPeriod}
              activeTab={activeChartTab}
              rangeStartDate={dateParams.start_date}
              rangeEndDate={dateParams.end_date}
              title={
                <Tabs
                  className={styles.timeCostTabs}
                  tabs={[
                    {
                      label: getContent('analytics.team.charts.time'),
                      onClick: () => setActiveChartTab('time'),
                      isActive: activeChartTab === 'time',
                    },
                    ...(hasPermission(PERMISSIONS.FINANCE_VIEW)
                      ? [
                          {
                            label: getContent('analytics.team.charts.cost'),
                            onClick: () => setActiveChartTab('cost'),
                            isActive: activeChartTab === 'cost',
                          },
                        ]
                      : []),
                  ]}
                />
              }
            />
          </div>

          <div className={styles.smallChartsRow}>
            <div className={styles.smallChart}>
              <AnalyticsKPIs
                data={teamKpiQuery.data}
                isFetching={teamKpiQuery.isFetching}
                hasFinanceView={hasPermission(PERMISSIONS.FINANCE_VIEW)}
                currencyCode={costSettingsData?.currency_code}
                isSmall={true}
              />
            </div>
            <div className={styles.smallChart}>
              <MeetingsByParticipantsPieChart<
                'inside_team' | 'cross_team' | 'external'
              >
                data={(teamMeetingsByParticipantsQuery.data as any) || []}
                title={getContent(
                  'analytics.team.charts.meetingsByParticipants',
                )}
              />
            </div>
            <div className={styles.smallChart}>
              <ParticipantsDistributionPieChart<
                'one_to_one' | 'three_to_five' | 'more_than_five'
              >
                data={(teamParticipantsDistributionQuery.data as any) || []}
                title={getContent('analytics.team.charts.meetingsDistribution')}
              />
            </div>
          </div>

          <ProductivitySection
            teamProductivityQuery={teamProductivityQuery}
            currentOrgViewType={currentOrgViewType}
            onOrgViewTypeChange={handleOrgViewTypeChange}
            orgViewTypeOptions={orgViewTypeOptions}
            productivitySortOptions={productivitySortOptions}
            productivitySortBy={productivitySortBy}
            onProductivitySortChange={handleProductivitySortChange}
            selectedTeam={selectedTeam}
            teamsList={teamsList}
          />

          <InsightsSection
            teamActivityQuery={teamActivityQuery}
            insightType={insightType}
            onTypeChange={handleTypeChange}
            sortConfig={sortConfig}
            onSort={handleSortChange}
            teamsList={teamsList}
          />

          <div className={`${kpiStyles.kpiCard} ${kpiStyles.kpiCardMoreKPI} `}>
            <div className={`${kpiStyles.kpiCardTitle}`}>
              {getContent('analytics.team.support.text')}{' '}
              <FeedbackButton className={kpiStyles.kpiCardButton}>
                {getContent('analytics.team.support.email')}
              </FeedbackButton>
            </div>
          </div>
        </>
      </PageContainer>
    </>
  );
};

export default AnalyticsPage;
