import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Button,
  Label,
  Select,
  type SelectOptionProps,
} from 'components/forms';
import { DatePicker, PageContainer, PageHeader, Tooltip } from 'components';
import { useContent } from 'globals/hooks/useContent';
import { AnalyticsKPIs } from './AnalyticsKPIs';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import { useNavigate } from 'react-router-dom';
import { RiArrowRightLine } from '@remixicon/react';
import { components, GroupBase, MenuListProps } from 'react-select';
import {
  useTeamChartsRefresh,
  useTeamKPI,
  useTeamMeetingsByParticipants,
  useTeamMemberActivity,
  useTeamParticipantsDistribution,
  useTeamProductivity,
  useTeamTimeAndCost,
} from 'globals/hooks/useTeamChart';
import { ProductivityChart } from '../productivity/ProductivityChart/ProductivityChart';
import {
  TeamInsightAttendee,
  TeamInsightCollaboration,
  TeamInsightOrganizer,
  TeamInsightRecurringMeetings,
  TeamInsightType,
  TeamProductivityParams,
} from 'globals/services/teamChartServiceTypes';
import { TeamTimeAndCostChart } from '../charts/TimeAndCostChart';
import { TeamInsights } from './TeamInsights/TeamInsights';
import { PeriodOption, periodOptions } from '../charts/chartHelpers';
import {
  DateRangeOption,
  dateRangeOptions,
  formatDate,
  getDateParams,
} from '../dateRangeHelpers';
import { format } from 'date-fns';
import styles from './AnalyticsPage.module.scss';
import kpiStyles from 'components/features/KPICard/KPICard.module.scss';
import { Tabs } from 'components/navigation';
import { ParticipantsDistributionPieChart } from '../charts/ParticipantsDistributionPieChart';
import { MeetingsByParticipantsPieChart } from '../charts/MeetingsByParticipantsPieChart';
import { SortDirection } from 'components/DataTable/useSortedData';
import { KeyPath } from 'components/DataTable/DataTable';
import { useMembers } from 'globals/hooks/useMembers';
import {
  useOrganization,
  usePermissions,
  useProfile,
  useSettings,
} from 'globals/hooks';
import { PERMISSIONS } from 'globals/constants/permissions';
import { useUpdatingToastSequentially } from 'globals/hooks/useUpdatingToastSequentially';
import NoItemsCallout from '../emptyStates/NoItemsCallout/NoItemsCallout';
import { formatTime } from 'globals/utils/formatTime';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { formatPercentage } from 'globals/utils/formatPercentage';
import { logEvent } from 'globals/utils/amplitude';
import { AMPLITUDE_EVENT_NAMES } from 'globals/constants/amplitudeEvents';
import getDateType from 'globals/utils/getDateType';
import { FeedbackButton } from 'components/features/FeedbackDialog/FeedbackButton';

type TeamSelectOption = SelectOptionProps<number | null>;
type OrgViewTypeOption = SelectOptionProps<TeamProductivityParams['list_type']>;
type ProductivitySortOption = SelectOptionProps<{
  sort_by: TeamProductivityParams['sort_by'];
  sort_order: TeamProductivityParams['sort_order'];
}>;

const AnalyticsPage = (): JSX.Element => {
  const { getContent } = useContent();
  const navigate = useNavigate();
  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [activeChartTab, setActiveChartTab] = useState<'time' | 'cost'>('time');
  const { teamsListQuery } = useTeamsList();
  const { data: teamsList = [] } = teamsListQuery;
  const { membersList } = useMembers();
  const { data: members } = membersList;
  const { profile } = useProfile();
  const { hasPermission } = usePermissions();
  const [insightType, setInsightType] = useState<TeamInsightType>('attendees');
  const [orgViewType, setOrgViewType] = useState<OrgViewTypeOption | null>(
    null,
  );

  const [productivitySortBy, setProductivitySortBy] = useState<{
    sort_by: TeamProductivityParams['sort_by'];
    sort_order: TeamProductivityParams['sort_order'];
  }>({ sort_by: 'deep_work', sort_order: 'desc' });

  const [timeAndCostChartPeriod, setTimeAndCostChartPeriod] =
    useSettings<PeriodOption>('TEAM_TIME_COST_PERIOD', periodOptions[0]);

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

  const entireOrganizationOption: TeamSelectOption = useMemo(
    () => ({
      label: getContent('analytics.team.filters.entireOrg'),
      value: null,
    }),
    [getContent],
  );

  const orgViewTypeOptions: OrgViewTypeOption[] = useMemo(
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

  const productivitySortOptions: ProductivitySortOption[] = useMemo(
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

  const [selectedTeam, setSelectedTeam] = useState<TeamSelectOption | null>(
    entireOrganizationOption,
  );
  const [dateRange, setDateRange] = useSettings<DateRangeOption>(
    'TEAM_DATE_RANGE',
    dateRangeOptions[0].options[0],
  );
  const [startDate, setStartDate] = useSettings<string | null>(
    'TEAM_START_DATE',
    null,
  );
  const [endDate, setEndDate] = useSettings<string | null>(
    'TEAM_END_DATE',
    null,
  );

  const currentOrgViewType = orgViewType || orgViewTypeOptions[1];

  useEffect(() => {
    if (!hasPermission(PERMISSIONS.FINANCE_VIEW) && activeChartTab === 'cost') {
      setActiveChartTab('time');
    }
  }, [hasPermission, activeChartTab]);

  // useEffect(() => {
  //   if (teamsList[0] && !selectedTeam) {
  //     setSelectedTeam({
  //       label: teamsList[0].name,
  //       value: teamsList[0].id,
  //     });
  //   }
  // }, [teamsList, selectedTeam]);

  const teamOptions = useMemo(() => {
    const currentMember = members.find((member) => member.id === profile?.id);
    const yourTeams = currentMember?.teams.map((team) => ({
      label: team.team_name,
      value: team.team_id,
    }));

    const otherTeams = teamsList
      .filter(
        (team) => !yourTeams?.some((yourTeam) => yourTeam.value === team.id),
      )
      .map((team) => ({
        label: team.name,
        value: team.id,
      }));

    const groupedOptions = [
      {
        options: [entireOrganizationOption],
      },
      ...(!!yourTeams?.length
        ? [
            {
              label: getContent('analytics.team.filters.yourTeams'),
              options: yourTeams,
            },
          ]
        : []),
      ...(!!otherTeams.length
        ? [
            {
              label: getContent('analytics.team.filters.otherTeams'),
              options: otherTeams,
            },
          ]
        : []),
    ];

    return groupedOptions;
  }, [members, profile?.id, teamsList]);

  const dateParams = useMemo(() => {
    const parsedStartDate = startDate ? new Date(startDate) : null;
    const parsedEndDate = endDate ? new Date(endDate) : null;
    const params = getDateParams(dateRange, parsedStartDate, parsedEndDate);

    const today = new Date();
    return (
      params ?? {
        start_date: format(today, 'yyyy-MM-dd'),
        end_date: format(today, 'yyyy-MM-dd'),
      }
    );
  }, [dateRange, startDate, endDate]);

  const selectedTeamValue =
    selectedTeam?.value ?? entireOrganizationOption.value;

  const teamKpiQuery = useTeamKPI({
    team_id: selectedTeamValue,
    ...dateParams,
  });

  const timeAndCostQuery = useTeamTimeAndCost({
    team_id: selectedTeamValue,
    type: activeChartTab === 'time' ? 'time' : 'cost',
    ...dateParams,
  });

  const teamProductivityQuery = useTeamProductivity({
    team_id: selectedTeamValue,
    list_type: currentOrgViewType.value,
    sort_by: productivitySortBy.sort_by,
    sort_order: productivitySortBy.sort_order,
    ...dateParams,
  });

  const teamParticipantsDistributionQuery = useTeamParticipantsDistribution({
    team_id: selectedTeamValue,
    ...dateParams,
  });

  const teamMeetingsByParticipantsQuery = useTeamMeetingsByParticipants({
    team_id: selectedTeamValue,
    ...dateParams,
  });

  const teamActivityQuery = useTeamMemberActivity({
    team_id: selectedTeamValue,
    table_type: insightType,
    sort_by: sortConfig.key,
    sort_order: sortConfig.direction,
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

  const { showToasts } = useUpdatingToastSequentially(!isFetching);

  const handleTeamChange = useCallback(
    (newTeam: TeamSelectOption | null) => {
      logEvent(AMPLITUDE_EVENT_NAMES.ANALYTICS_FILTERS_ENGAGED, {
        Type: 'User Cohort',
        'User Cohort':
          newTeam?.label === entireOrganizationOption.label
            ? newTeam.label
            : 'Team',
        'Date Type': getDateType(dateRange),
      });

      if (newTeam === null) {
        setSelectedTeam(entireOrganizationOption);
      } else {
        setSelectedTeam(newTeam);
      }
    },
    [dateRange],
  );

  const handleDateRangeChange = useCallback(
    (newDateRange: DateRangeOption | null) => {
      if (newDateRange?.value !== 'custom') {
        logEvent(AMPLITUDE_EVENT_NAMES.ANALYTICS_FILTERS_ENGAGED, {
          Type: 'Date',
          'User Cohort':
            selectedTeamValue === entireOrganizationOption.value
              ? selectedTeam?.label
              : 'Team',
          'Date Type': getDateType(newDateRange),
        });
      }

      if (!newDateRange) return;

      if (newDateRange.value === 'custom') {
        setShowDatePicker(true);
        return;
      }
      setDateRange(newDateRange);
    },
    [setDateRange, selectedTeam?.label],
  );

  const handleCustomDateApply = useCallback(
    (start: Date, end: Date) => {
      setStartDate(start.toISOString());
      setEndDate(end.toISOString());
      setShowDatePicker(false);
      setDateRange({
        label: `${formatDate(start)} - ${formatDate(end)}`,
        value: 'custom',
        type: 'custom',
      });

      logEvent(AMPLITUDE_EVENT_NAMES.ANALYTICS_FILTERS_ENGAGED, {
        Type: 'Date',
        'User Cohort':
          selectedTeamValue === entireOrganizationOption.value
            ? selectedTeam?.label
            : 'Team',
        'Date Type': getDateType(dateRange, start, end),
      });
    },
    [setDateRange, setStartDate, setEndDate, selectedTeam?.label, dateRange],
  );

  const { refreshAllTeamCharts } = useTeamChartsRefresh();

  const handleRefresh = () => {
    showToasts();
    teamsListQuery.refetch();
    refreshAllTeamCharts();
  };

  const handleOrgViewTypeChange = useCallback(
    (newValue: OrgViewTypeOption | null) => {
      if (newValue) {
        setOrgViewType(newValue);
      }
    },
    [],
  );

  const handleProductivitySortChange = useCallback(
    (newValue: ProductivitySortOption | null) => {
      if (newValue) {
        setProductivitySortBy(newValue.value);
      }
    },
    [],
  );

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

  const handleSortChange = (
    key:
      | KeyPath<TeamInsightAttendee>
      | KeyPath<TeamInsightOrganizer>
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

  const hasTeams = teamOptions.length > 1;

  const CustomMenuList = useMemo(() => {
    return (
      props: MenuListProps<
        TeamSelectOption,
        false,
        GroupBase<TeamSelectOption>
      >,
    ) => (
      <components.MenuList {...props}>
        {props.children}
        {!hasTeams && (
          <div className={styles.organizationSelectEmpty}>
            <span className={styles.organizationSelectEmptyText}>
              {getContent('analytics.team.filters.noTeams')}
            </span>
            <Button
              variant="secondary"
              onClick={() => navigate('/settings/teams')}
              size="small"
              tabIndex={-1}
            >
              {getContent('analytics.team.filters.setUpTeamsBtn')}
              <RiArrowRightLine size={16} />
            </Button>
          </div>
        )}
      </components.MenuList>
    );
  }, [navigate, hasTeams]);

  return (
    <>
      <PageHeader
        title={getContent('analytics.team.title')}
        actions={
          <div className={styles.headerActions}>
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
        <div className={styles.filterRow}>
          <div className={styles.teamSelect}>
            <Select<number | null>
              options={teamOptions}
              value={selectedTeam}
              onChange={handleTeamChange}
              placeholder={getContent('analytics.team.filters.teamPlaceholder')}
              menuPlacement="bottom"
              menuPosition="fixed"
              isSearchable={false}
              isClearable={selectedTeam?.value !== null}
              formatGroupLabel={(group: GroupBase<TeamSelectOption>) =>
                group.label && (
                  <div className={styles.selectGroupLabel}>{group.label}</div>
                )
              }
              components={{
                MenuList: CustomMenuList,
              }}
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
              }}
            />
            {showDatePicker && (
              <div className={styles.datePickerWrapper}>
                <DatePicker
                  onApply={handleCustomDateApply}
                  onCancel={() => setShowDatePicker(false)}
                  initialStartDate={
                    startDate ? new Date(startDate) : new Date()
                  }
                  initialEndDate={endDate ? new Date(endDate) : new Date()}
                />
              </div>
            )}
          </div>
        </div>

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
          <div className={styles.mainChart}>
            <ProductivityChart
              productivity={teamProductivityQuery.data?.productivity}
              distribution={teamProductivityQuery.data?.data}
              isLoading={teamProductivityQuery.isLoading}
              productivityDistributionCustomContent={
                currentOrgViewType.value === 'teams' &&
                !teamProductivityQuery.data?.data?.length ? (
                  <NoItemsCallout
                    className={styles.noTeamsCallout}
                    title={getContent(
                      'analytics.team.productivity.noTeamsTitle',
                    )}
                    message={getContent(
                      'analytics.team.productivity.noTeamsMessage',
                    )}
                    button={{
                      text: `${getContent(`analytics.team.filters.setUpTeamsBtn`)}`,
                      onClick: () => {
                        navigate('/settings/teams');
                      },
                    }}
                  />
                ) : undefined
              }
              actions={
                <div className={styles.productivityActions}>
                  {selectedTeam?.value === null && (
                    <div className={styles.productivityActionsSelect}>
                      <Label
                        text={getContent(
                          'analytics.team.productivity.listLabel',
                        )}
                        size="large"
                        className={styles.productivityActionsLabel}
                      />
                      <Select<TeamProductivityParams['list_type']>
                        options={orgViewTypeOptions}
                        value={currentOrgViewType}
                        onChange={handleOrgViewTypeChange}
                        menuPlacement="bottom"
                        menuPosition="fixed"
                        isSearchable={false}
                        styles={{
                          control: (base) => ({
                            ...base,
                            minWidth: '140px',
                          }),
                        }}
                      />
                    </div>
                  )}
                  <div className={styles.productivityActionsSelect}>
                    <Label
                      text={getContent('analytics.team.productivity.sortLabel')}
                      size="large"
                      className={styles.productivityActionsLabel}
                    />
                    <Select<{
                      sort_by: TeamProductivityParams['sort_by'];
                      sort_order: TeamProductivityParams['sort_order'];
                    }>
                      options={productivitySortOptions}
                      value={productivitySortOptions.find(
                        (option) =>
                          option.value.sort_by === productivitySortBy.sort_by &&
                          option.value.sort_order ===
                            productivitySortBy.sort_order,
                      )}
                      onChange={handleProductivitySortChange}
                      menuPlacement="bottom"
                      menuPosition="fixed"
                      isSearchable={false}
                      menuAlign="right"
                    />
                  </div>
                </div>
              }
            />
          </div>
          <TeamInsights
            data={teamActivityQuery.data || []}
            insightType={insightType}
            setInsightType={handleTypeChange}
            sortConfig={sortConfig}
            onSort={handleSortChange}
            isLoading={teamActivityQuery.isPending}
            customNoData={
              !teamsList.length
                ? {
                    render: (
                      <NoItemsCallout
                        className={styles.noTeamsCalloutInsights}
                        title={getContent(
                          'analytics.team.productivity.noTeamsTitle',
                        )}
                        message={getContent(
                          'analytics.team.productivity.noTeamsMessage',
                        )}
                        button={{
                          text: `${getContent(`analytics.team.filters.setUpTeamsBtn`)}`,
                          onClick: () => {
                            navigate('/settings/teams');
                          },
                        }}
                      />
                    ),
                    tab: 'teams_collab',
                  }
                : undefined
            }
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
