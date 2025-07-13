import React, { useState, useMemo, useEffect } from 'react';
import { Select, Button, SelectOptionProps } from 'components/forms';
import { DatePicker, Tooltip, PageContainer, PageHeader } from 'components';
import { KPICard } from 'components/features';
import { TeamTimeAndCostChart } from '../charts/TimeAndCostChart';
import { periodOptions } from '../charts/chartHelpers';
import {
  ToastConfig,
  useUpdatingToastSequentially,
} from 'globals/hooks/useUpdatingToastSequentially';
import { useMembers } from 'globals/hooks/useMembers';
import {
  PersonalInsightType,
  PersonalInsightCollaboration,
  PersonalInsightRecurringMeetings,
  PersonalKPI,
} from 'globals/services/personalChartServiceTypes';
import { PersonalInsights } from './PersonalInsights/PersonalInsights';
import {
  usePersonalKPI,
  usePersonalTimeAndCost,
  usePersonalParticipantsDistribution,
  usePersonalMemberActivity,
  usePersonalChartsRefresh,
  usePersonalMeetingsByParticipants,
  usePersonalProductivity,
} from 'globals/hooks/usePersonalChart';
import { useProfile, useSettings } from 'globals/hooks';
import {
  dateRangeOptions,
  getDateParams,
  formatDate,
  DateRangeOption,
} from '../dateRangeHelpers';
import { PeriodOption } from '../charts/chartHelpers';
import kpiStyles from 'components/features/KPICard/KPICard.module.scss';
import styles from './PersonalAnalyticsPage.module.scss';
import { ParticipantsDistributionPieChart } from '../charts/ParticipantsDistributionPieChart';
import { MeetingsByParticipantsPieChart } from '../charts/MeetingsByParticipantsPieChart';
import { SortDirection } from 'components/DataTable/useSortedData';
import { KeyPath } from 'components/DataTable/DataTable';
import { toDecimal } from 'globals/utils/number';
import { ProductivityOverall } from '../productivity/ProductivityOverall/ProductivityOverall';
import classNames from 'classnames';
import { Link, useNavigate } from 'react-router-dom';
import { RiArrowRightLine } from '@remixicon/react';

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

const SET_UP_COST_KPI = ['total_meetings_cost', 'avg_daily_meetings_cost'];

const PersonalAnalyticsPage = (): JSX.Element => {
  const navigate = useNavigate();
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

  const [selectedMember, setSelectedMember] =
    useState<SelectOptionProps<number> | null>(null);
  const { membersList } = useMembers();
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
    return getDateParams(dateRange, parsedStartDate, parsedEndDate);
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
    setStartDate(start.toISOString());
    setEndDate(end.toISOString());
    setShowDatePicker(false);
    setDateRange({
      label: `${formatDate(start)} - ${formatDate(end)}`,
      value: 'custom',
    });
  };

  const { refreshAllPersonalCharts } = usePersonalChartsRefresh();

  const handleRefresh = () => {
    membersList.refetch();
    refreshAllPersonalCharts();
  };

  const handleMemberChange = (newMember: SelectOptionProps<number> | null) => {
    setSelectedMember(newMember);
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

  const renderKPI = (kpi: PersonalKPI, className?: string) => {
    const isCost = SET_UP_COST_KPI.includes(kpi.key);
    const hasValue = kpi.value !== null;

    return (
      <KPICard
        key={kpi.key}
        title={kpi.title}
        value={kpi.value}
        typeValue={kpi.type_value}
        change={kpi.change}
        className={className}
        isLoading={false}
        isPositive={kpi.positive}
        customValue={
          isCost && !hasValue ? (
            <Button
              size="small"
              variant="secondary"
              onClick={() => {
                navigate(`/settings/meetings-costs`);
              }}
            >
              Set up cost
              <RiArrowRightLine size={14} />
            </Button>
          ) : null
        }
      />
    );
  };

  return (
    <>
      <PageHeader
        title="Member"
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
                ? Array(4)
                    .fill(0)
                    .map((_, index) => (
                      <KPICard
                        key={`skeleton-${index}`}
                        title=""
                        value=""
                        className={styles.kpiCard}
                        isLoading={true}
                      />
                    ))
                : (personalKpiQuery.data || [])
                    .slice(0, 4)
                    .map((kpi) => renderKPI(kpi, styles.kpiCard))}
            </div>
            <div className={styles.mainChart}>
              <TeamTimeAndCostChart
                data={personalTimeAndCostQuery.data || []}
                title="Meetings time"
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
                    label: 'Meetings time ratio',
                    value: 'ratio',
                    shouldShow: () => true,
                  },
                ]}
                rightAxisFormatter={(value: number) => `${toDecimal(value)}%`}
                leftAxisFormatter={(value: number) => `${toDecimal(value)}h`}
                chartPeriod={timeAndCostChartPeriod}
                setChartPeriod={setTimeAndCostChartPeriod}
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
                            value=""
                            isLoading={true}
                          />
                        ))
                    : (personalKpiQuery.data || [])
                        .slice(-2)
                        .map((kpi) => renderKPI(kpi))}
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
                <Link to="mailto:support@spryplan.com">
                  support@spryplan.com
                </Link>
              </div>
            </div>
          </>
        )}
      </PageContainer>
    </>
  );
};

export default PersonalAnalyticsPage;
