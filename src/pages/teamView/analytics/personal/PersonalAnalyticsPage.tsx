import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button, Select, SelectOptionProps } from 'components/forms';
import Avatar from 'components/Avatar/Avatar';
import { DatePicker, PageContainer, PageHeader, Tooltip } from 'components';
import { useContent } from 'globals/hooks/useContent';
import { AnalyticsKPIs } from '../team/AnalyticsKPIs';
import { useTableSort } from 'components/DataTable/useTableSort';
import { TeamTimeAndCostChart } from '../charts/TimeAndCostChart';
import { PeriodOption, periodOptions } from '../charts/chartHelpers';
import { useUpdatingToastSequentially } from 'globals/hooks/useUpdatingToastSequentially';
import { useMembers } from 'globals/hooks/useMembers';
import {
  PersonalInsightCollaboration,
  PersonalInsightRecurringMeetings,
  PersonalInsightType,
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
  useSelectedOrganizationId,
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
import { KeyPath } from 'components/DataTable/DataTable';
import { toDecimal } from 'globals/utils/number';
import { ProductivityOverall } from '../productivity';
import { formatPercentage } from 'globals/utils/formatPercentage';
import { AMPLITUDE_EVENT_NAMES } from 'globals/constants/amplitudeEvents';
import { logEvent } from 'globals/utils/amplitude';
import getDateType from 'globals/utils/getDateType';
import { FeedbackButton } from 'components/features/FeedbackDialog/FeedbackButton';
import InsightsButton from 'components/features/InsightsButton/InsightsButton';
import { useInsights } from 'globals/context/InsightsContext';

const PersonalAnalyticsPage = (): JSX.Element => {
  const { getContent } = useContent();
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
  const { sortConfig, handleSortChange, setSortConfig } = useTableSort<
    PersonalInsightCollaboration & PersonalInsightRecurringMeetings
  >('collab_time', 'desc');

  const handleTypeChange = (type: PersonalInsightType) => {
    setInsightType(type);
    if (type === 'collaboration') {
      setSortConfig({
        key: 'collab_time' as KeyPath<PersonalInsightCollaboration>,
        direction: 'desc',
      });
    } else {
      setSortConfig({
        key: 'total_time' as KeyPath<PersonalInsightRecurringMeetings>,
        direction: 'desc',
      });
    }
  };

  const { profile } = useProfile();
  const { hasPermission } = usePermissions();
  const { setScopeLabel, setScopePhotoUrl, setScopeIsSelf, isOpen: insightsOpen, open: openInsights } = useInsights();
  const [searchParams] = useSearchParams();

  const [selectedMember, setSelectedMember] =
    useState<SelectOptionProps<number> | null>(null);
  const { membersList } = useMembers(true, 0, 20, '', undefined, true);

  const memberOptions = useMemo(() => {
    return membersList?.data
      ?.filter((member) => Boolean(member) && member.status !== 'pending')
      .map((member) => ({
        label: `${member.name || member.email}${member.id === profile?.id ? ' (You)' : ''}`,
        value: member.id,
        photoUrl: member.photo_url ?? null,
        name: member.name || member.email,
        showAvatar: true,
        avatar: member.photo_url ?? null,
      }));
  }, [membersList, profile]);

  const { selectedOrgId } = useSelectedOrganizationId();
  const memberFilterApplied = useRef(false);

  useEffect(() => {
    memberFilterApplied.current = false;
    setSelectedMember(null);
  }, [selectedOrgId]);

  useEffect(() => {
    if (!memberOptions?.length) return;

    const memberId = searchParams.get('memberId');
    const memberName = searchParams.get('member');

    // Query param filter takes highest priority — apply once per mount
    if ((memberId || memberName) && !memberFilterApplied.current) {
      const match = memberId
        ? memberOptions.find((m) => String(m.value) === memberId)
        : memberOptions.find((m) => m.label.toLowerCase().includes(memberName!.toLowerCase()));
      if (match) {
        memberFilterApplied.current = true;
        setSelectedMember(match);
        openInsights();
        return;
      }
    }

    // Default: select current user or first member
    setSelectedMember((prev) => {
      if (prev) return prev;
      return (
        memberOptions.find((m) => m.value === profile?.id) ??
        memberOptions[0] ??
        null
      );
    });
  }, [memberOptions, searchParams]);

  useEffect(() => {
    setScopeLabel(selectedMember?.label ?? null);
    setScopePhotoUrl((selectedMember as any)?.photoUrl ?? null);
    setScopeIsSelf(selectedMember?.value === profile?.id);
    return () => { setScopeLabel(null); setScopePhotoUrl(null); setScopeIsSelf(true); };
  }, [selectedMember?.label, profile?.id]);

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

  const isSelectedMemberValid = useMemo(() => {
    if (!selectedMember || !memberOptions.length) return false;
    return memberOptions.some((opt) => opt.value === selectedMember.value);
  }, [selectedMember, memberOptions]);

  const personalKpiQuery = usePersonalKPI(
    {
      member_id: selectedMember?.value ?? memberOptions[0]?.value,
      ...dateParams,
    },
    isSelectedMemberValid,
  );

  const personalTimeAndCostQuery = usePersonalTimeAndCost(
    {
      member_id: selectedMember?.value ?? memberOptions[0]?.value,
      ...dateParams,
    },
    isSelectedMemberValid,
  );

  const personalParticipantsDistributionQuery =
    usePersonalParticipantsDistribution(
      {
        member_id: selectedMember?.value ?? memberOptions[0]?.value,
        ...dateParams,
      },
      isSelectedMemberValid,
    );

  const personalMeetingsByParticipantsQuery = usePersonalMeetingsByParticipants(
    {
      member_id: selectedMember?.value ?? memberOptions[0]?.value,
      ...dateParams,
    },
    isSelectedMemberValid,
  );

  const personalActivityQuery = usePersonalMemberActivity(
    {
      member_id: selectedMember?.value ?? memberOptions[0]?.value,
      type: insightType,
      sort_by: sortConfig.key as any,
      sort_order: sortConfig.direction || 'desc',
      ...dateParams,
    },
    isSelectedMemberValid,
  );

  const personalProductivityQuery = usePersonalProductivity(
    {
      member_id: selectedMember?.value ?? memberOptions[0]?.value,
      ...dateParams,
    },
    isSelectedMemberValid,
  );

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

  return (
    <>
      <PageHeader
        title={getContent('analytics.personal.title')}
        actions={
          <div className="flex items-center gap-2">
            <InsightsButton />
            <Tooltip overlay={getContent('analytics.personal.refreshTooltip')}>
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
              placeholder={getContent(
                'analytics.personal.filters.memberPlaceholder',
              )}
              menuPlacement="bottom"
              menuPosition="fixed"
              isSearchable={false}
              formatOptionLabel={(opt: any) => (
                <div className="flex items-center gap-2">
                  <Avatar src={opt.photoUrl} name={opt.name ?? opt.label} size="small" isRounded />
                  <span>{opt.label}</span>
                </div>
              )}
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
                container: (base) => ({
                  ...base,
                  width: '148px',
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
            <p>{getContent('analytics.personal.filters.emptyState')}</p>
          </div>
        ) : (
          <>
            <AnalyticsKPIs
              data={personalKpiQuery.data}
              isFetching={personalKpiQuery.isFetching}
              hasFinanceView={hasPermission(PERMISSIONS.FINANCE_VIEW)}
              currencyCode={costSettingsData?.currency_code}
              maxCards={hasPermission(PERMISSIONS.FINANCE_VIEW) ? 4 : 2}
            />
            <div className={styles.mainChart}>
              <TeamTimeAndCostChart
                data={personalTimeAndCostQuery.data || []}
                title={
                  <div className={styles.teamChartTitle}>
                    {getContent('analytics.personal.charts.meetingsTime')}
                  </div>
                }
                barChartCategories={[
                  {
                    label: getContent('analytics.personal.charts.recurring'),
                    value: 'recurring',
                    key: 'recurring',
                    shouldShow: () => true,
                  },
                  {
                    label: getContent('analytics.personal.charts.oneTime'),
                    value: 'one_time',
                    key: 'one_time',
                    shouldShow: () => true,
                  },
                ]}
                lineChartCategories={[
                  {
                    label: getContent('analytics.personal.charts.ratio'),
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
                <AnalyticsKPIs
                  data={personalKpiQuery.data}
                  isFetching={personalKpiQuery.isFetching}
                  hasFinanceView={hasPermission(PERMISSIONS.FINANCE_VIEW)}
                  currencyCode={costSettingsData?.currency_code}
                  isSmall={true}
                />
              </div>
              <div className={styles.smallChart}>
                <MeetingsByParticipantsPieChart<
                  'inside_team' | 'cross_team' | 'external'
                >
                  data={(personalMeetingsByParticipantsQuery.data as any) || []}
                  title={getContent(
                    'analytics.personal.charts.meetingsByParticipants',
                  )}
                />
              </div>
              <div className={styles.smallChart}>
                <ParticipantsDistributionPieChart<
                  'one_to_one' | 'three_to_five' | 'more_than_five'
                >
                  data={
                    (personalParticipantsDistributionQuery.data as any) || []
                  }
                  title={getContent(
                    'analytics.personal.charts.meetingsDistribution',
                  )}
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
                {getContent('analytics.team.support.text')}{' '}
                <FeedbackButton className={kpiStyles.kpiCardButton}>
                  {getContent('analytics.team.support.email')}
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
