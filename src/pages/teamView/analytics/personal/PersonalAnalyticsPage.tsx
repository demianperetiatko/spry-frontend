import React, { useEffect, useMemo, useState } from 'react';
import { Button, Select, SelectOptionProps } from 'components/forms';
import { DatePicker, PageContainer, PageHeader, Tooltip } from 'components';
import { KPICard } from 'components/features';
import { TeamTimeAndCostChart } from '../charts/TimeAndCostChart';
import { PeriodOption, periodOptions } from '../charts/chartHelpers';
import { useUpdatingToastSequentially } from 'globals/hooks/useUpdatingToastSequentially';
import { useMembers } from 'globals/hooks/useMembers';
import {
  PersonalInsightCollaboration,
  PersonalInsightRecurringMeetings,
  PersonalInsightType,
  PersonalKPI,
} from 'globals/services/personalChartServiceTypes';
import { PersonalInsights } from './PersonalInsights/PersonalInsights';
import {
  usePersonalChartsRefresh,
  usePersonalKPI,
  usePersonalMeetingsByParticipants,
  usePersonalMemberActivity,
  usePersonalParticipantsDistribution,
  usePersonalProductivity,
  usePersonalTimeAndCost,
} from 'globals/hooks/usePersonalChart';
import {
  useOrganization,
  usePermissions,
  useProfile,
  useSettings,
} from 'globals/hooks';
import { PERMISSIONS } from 'globals/constants/permissions';
import {
  DateRangeOption,
  dateRangeOptions,
  formatDate,
  getDateParams,
} from '../dateRangeHelpers';
import { format } from 'date-fns';
import kpiStyles from 'components/features/KPICard/KPICard.module.scss';
import styles from './PersonalAnalyticsPage.module.scss';
import { ParticipantsDistributionPieChart } from '../charts/ParticipantsDistributionPieChart';
import { MeetingsByParticipantsPieChart } from '../charts/MeetingsByParticipantsPieChart';
import { SortDirection } from 'components/DataTable/useSortedData';
import { KeyPath } from 'components/DataTable/DataTable';
import { toDecimal } from 'globals/utils/number';
import { ProductivityOverall } from '../productivity';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { formatPercentage } from 'globals/utils/formatPercentage';
import { AMPLITUDE_EVENT_NAMES } from 'globals/constants/amplitudeEvents';
import { logEvent } from 'globals/utils/amplitude';
import getDateType from 'globals/utils/getDateType';
import { FeedbackButton } from '../../../../components/features/FeedbackDialog/FeedbackButton';

const SET_UP_COST_KPI = ['total_meetings_cost', 'avg_daily_meetings_cost'];

const PersonalAnalyticsPage = (): JSX.Element => {
  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;

  const [dateRange, setDateRange] = useSettings<DateRangeOption>(
    'PERSONAL_DATE_RANGE',
    dateRangeOptions[0].options[0],
  );
  const [startDate, setStartDate] = useSettings<string | null>(
    'PERSONAL_START_DATE',
    null,
  );
  const [endDate, setEndDate] = useSettings<string | null>(
    'PERSONAL_END_DATE',
    null,
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [timeAndCostChartPeriod, setTimeAndCostChartPeriod] =
    useSettings<PeriodOption>('PERSONAL_TIME_COST_PERIOD', periodOptions[0]);

  const [insightType, setInsightType] =
    useState<PersonalInsightType>('collaboration');
  const [sortConfig, setSortConfig] = useState<{
    key:
      | KeyPath<PersonalInsightCollaboration>
      | KeyPath<PersonalInsightRecurringMeetings>;
    direction: SortDirection;
  }>({
    key: 'collab_time',
    direction: 'desc',
  });

  const handleTypeChange = (type: PersonalInsightType) => {
    setInsightType(type);
    if (type === 'collaboration') {
      setSortConfig({ key: 'collab_time', direction: 'desc' });
    } else {
      setSortConfig({ key: 'total_time', direction: 'desc' });
    }
  };

  const { profile } = useProfile();
  const { hasPermission } = usePermissions();

  const [selectedMember, setSelectedMember] =
    useState<SelectOptionProps<number> | null>(null);
  const { membersList } = useMembers(true, 0, 20, '', undefined, true);
  const memberOptions = useMemo(() => {
    return membersList?.data
      ?.filter((member) => member.status !== 'pending')
      .map((member) => ({
        label: `${member.name}${member.id === profile?.id ? ' (You)' : ''}`,
        value: member.id,
      }));
  }, [membersList, profile]);

  useEffect(() => {
    const currentMember =
      memberOptions.find((member) => member.value === profile?.id) ??
      memberOptions[0];
    if (currentMember && !selectedMember) {
      setSelectedMember(currentMember);
    }
  }, [memberOptions, selectedMember, profile]);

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

  const personalKpiQuery = usePersonalKPI({
    member_id: selectedMember?.value,
    ...dateParams,
  });

  const personalTimeAndCostQuery = usePersonalTimeAndCost({
    member_id: selectedMember?.value,
    ...dateParams,
  });

  const personalParticipantsDistributionQuery =
    usePersonalParticipantsDistribution({
      member_id: selectedMember?.value,
      ...dateParams,
    });

  const personalMeetingsByParticipantsQuery = usePersonalMeetingsByParticipants(
    {
      member_id: selectedMember?.value,
      ...dateParams,
    },
  );

  const personalActivityQuery = usePersonalMemberActivity({
    member_id: selectedMember?.value,
    type: insightType,
    sort_by: sortConfig.key,
    sort_order: sortConfig.direction || 'desc',
    ...dateParams,
  });

  const personalProductivityQuery = usePersonalProductivity({
    member_id: selectedMember?.value,
    ...dateParams,
  });

  const isFetching = [
    membersList.isFetching && !membersList.isLoading,
    personalKpiQuery.isFetching,
    personalTimeAndCostQuery.isFetching,
    personalParticipantsDistributionQuery.isFetching,
    personalActivityQuery.isFetching,
    personalProductivityQuery.isFetching,
  ].some(Boolean);

  const { showToasts } = useUpdatingToastSequentially(!isFetching);

  const handleDateRangeChange = (newDateRange: DateRangeOption) => {
    if (newDateRange?.value !== 'custom') {
      logEvent(AMPLITUDE_EVENT_NAMES.ANALYTICS_FILTERS_ENGAGED, {
        Type: 'Date',
        'User Cohort': 'Member',
        'Date Type': getDateType(newDateRange),
      });
    }

    if (newDateRange.value === 'custom') {
      setShowDatePicker(true);
      return;
    }

    setDateRange(newDateRange);
  };

  const handleCustomDateApply = (start: Date, end: Date) => {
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
      'User Cohort': 'Member',
      'Date Type': getDateType(dateRange, start, end),
    });
  };

  const { refreshAllPersonalCharts } = usePersonalChartsRefresh();

  const handleRefresh = () => {
    showToasts();
    membersList.refetch();
    refreshAllPersonalCharts();
  };

  const handleMemberChange = (newMember: SelectOptionProps<number> | null) => {
    setSelectedMember(newMember);

    logEvent(AMPLITUDE_EVENT_NAMES.ANALYTICS_FILTERS_ENGAGED, {
      Type: 'User Cohort',
      'User Cohort': 'Member',
      'Date Type': getDateType(dateRange),
    });
  };

  const handleSortChange = (
    key: KeyPath<
      PersonalInsightCollaboration | PersonalInsightRecurringMeetings
    >,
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

  const renderKPI = (
    kpi: PersonalKPI,
    tooltipPlacement = 'top',
    className?: string,
  ) => {
    return (
      <KPICard
        key={kpi.key}
        title={kpi.title}
        value={kpi.value}
        keyValue={kpi.key}
        typeValue={kpi.type_value}
        currency={costSettingsData?.currency_code}
        change={kpi.change}
        className={className}
        isLoading={false}
        isPositive={kpi.positive}
        tooltipPlacement={tooltipPlacement}
      />
    );
  };

  const kpiForRole = useMemo(() => {
    if (!personalKpiQuery.data) return [];

    if (!hasPermission(PERMISSIONS.FINANCE_VIEW)) {
      return personalKpiQuery.data.filter(
        (kpi) => !SET_UP_COST_KPI.includes(kpi.key),
      );
    }

    return personalKpiQuery.data;
  }, [personalKpiQuery.data, hasPermission]);

  return (
    <>
      <PageHeader
        title="Member"
        actions={
          <div className={styles.headerActions}>
            <Tooltip overlay="Refresh data">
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
          <div className={styles.memberSelect}>
            <Select
              options={memberOptions}
              value={selectedMember}
              onChange={handleMemberChange}
              placeholder="[Member name]"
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

        {!selectedMember ? (
          <div className={styles.emptyState}>
            <p>No member selected to view analytics</p>
          </div>
        ) : (
          <>
            <div className={styles.kpiGrid}>
              {personalKpiQuery.isFetching
                ? Array(hasPermission(PERMISSIONS.FINANCE_VIEW) ? 4 : 2)
                    .fill(0)
                    .map((_, index) => (
                      <KPICard
                        key={`skeleton-${index}`}
                        title=""
                        className={styles.kpiCard}
                        isLoading={true}
                      />
                    ))
                : kpiForRole
                    .slice(0, hasPermission(PERMISSIONS.FINANCE_VIEW) ? 4 : 2)
                    .map((kpi, index, arr) => {
                      const isLast = index === arr.length - 1;
                      const tooltipPlacement = isLast ? 'topRight' : 'top';

                      return renderKPI(kpi, tooltipPlacement, styles.kpiCard);
                    })}
            </div>
            <div className={styles.mainChart}>
              <TeamTimeAndCostChart
                data={personalTimeAndCostQuery.data || []}
                title={
                  <div className={styles.teamChartTitle}>Meetings time</div>
                }
                barChartCategories={[
                  {
                    label: 'Recurring',
                    value: 'recurring',
                    key: 'recurring',
                    shouldShow: () => true,
                  },
                  {
                    label: 'One time',
                    value: 'one_time',
                    key: 'one_time',
                    shouldShow: () => true,
                  },
                ]}
                lineChartCategories={[
                  {
                    label: 'Meetings time ratio',
                    value: 'ratio',
                    key: 'meetings_time_ratio',
                    shouldShow: () => true,
                  },
                ]}
                rightAxisFormatter={(value: number) =>
                  `${formatPercentage(value)}`
                }
                leftAxisFormatter={(value: number) => `${toDecimal(value)}h`}
                chartPeriod={timeAndCostChartPeriod}
                setChartPeriod={setTimeAndCostChartPeriod}
                rangeStartDate={dateParams.start_date}
                rangeEndDate={dateParams.end_date}
              />
            </div>
            <div className={styles.smallChartsRow}>
              <div className={styles.smallChart}>
                <div
                  className={classNames(
                    styles.kpiGrid,
                    styles.additionalKpiGrid,
                  )}
                >
                  {personalKpiQuery.isFetching
                    ? Array(2)
                        .fill(0)
                        .map((_, index) => (
                          <KPICard
                            key={`skeleton-small-${index}`}
                            title=""
                            isLoading={true}
                          />
                        ))
                    : kpiForRole.slice(-2).map((kpi) => renderKPI(kpi))}
                </div>
              </div>
              <div className={styles.smallChart}>
                <MeetingsByParticipantsPieChart<
                  'inside_team' | 'cross_team' | 'external'
                >
                  data={(personalMeetingsByParticipantsQuery.data as any) || []}
                  title="Meetings by participants"
                />
              </div>
              <div className={styles.smallChart}>
                <ParticipantsDistributionPieChart<
                  'one_to_one' | 'three_to_five' | 'more_than_five'
                >
                  data={
                    (personalParticipantsDistributionQuery.data as any) || []
                  }
                  title="Meetings distribution"
                />
              </div>
            </div>
            <div className={styles.productivityRow}>
              <div className={styles.productivityChart}>
                <ProductivityOverall
                  productivity={personalProductivityQuery.data?.productivity}
                />
              </div>
              <div className={styles.insights}>
                <PersonalInsights
                  data={personalActivityQuery.data || []}
                  type={insightType}
                  onTypeChange={handleTypeChange}
                  sortConfig={sortConfig}
                  onSort={handleSortChange}
                  isLoading={personalActivityQuery.isFetching}
                />
              </div>
            </div>
            <div
              className={`${kpiStyles.kpiCard} ${kpiStyles.kpiCardMoreKPI} `}
            >
              <div className={`${kpiStyles.kpiCardTitle}`}>
                Need more analytics? Contact us by{' '}
                <FeedbackButton className={kpiStyles.kpiCardButton}>
                  support@spryplan.com
                </FeedbackButton>
              </div>
            </div>
          </>
        )}
      </PageContainer>
    </>
  );
};

export default PersonalAnalyticsPage;
