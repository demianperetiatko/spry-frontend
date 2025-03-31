import React, { useState, useMemo, useEffect } from 'react';
import { Select, Button, SelectOptionProps } from 'components/forms';
import { DatePicker, Tooltip } from 'components';
import { KPICard } from '../KPICard/KPICard';
import { TeamTimeAndCostChart } from '../charts/TimeAndCostChart';
import { TimeRatioChart } from '../charts/TimeRatioChart';
import { ParticipantsDistributionChart } from '../charts/ParticipantsDistributionChart';
import { PageContainer, PageHeader } from 'components';
import { periodOptions } from '../charts/chartHelpers';
import {
  ToastConfig,
  useUpdatingToastSequentially,
} from 'globals/hooks/useUpdatingToastSequentially';
import { useMembers } from 'globals/hooks/useMembers';
import {
  PersonalInsightType,
  PersonalSortType,
  PersonalPeriodType,
  PersonalParticipantDistributionData,
} from 'globals/services/personalChartServiceTypes';
import { PersonalInsights } from './PersonalInsights/PersonalInsights';
import {
  usePersonalKPI,
  usePersonalTimeAndCost,
  usePersonalTimeRatio,
  usePersonalParticipantsDistribution,
  usePersonalMemberActivity,
  usePersonalChartsRefresh,
} from 'globals/hooks/usePersonalChart';
import { useProfile } from 'globals/hooks';
import {
  dateRangeOptions,
  getDateParams,
  formatDate,
} from '../dateRangeHelpers';

import styles from './PersonalAnalyticsPage.module.scss';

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

const PersonalAnalyticsPage = (): JSX.Element => {
  const [dateRange, setDateRange] = useState<
    SelectOptionProps<number | string>
  >(dateRangeOptions[0].options[1]);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [timeAndCostChartPeriod, setTimeAndCostChartPeriod] = useState<
    SelectOptionProps<PersonalPeriodType>
  >(periodOptions[0]);

  const [timeRatioChartPeriod, setTimeRatioChartPeriod] = useState<
    SelectOptionProps<PersonalPeriodType>
  >(periodOptions[0]);

  const [participantsChartPeriod, setParticipantsChartPeriod] = useState<
    SelectOptionProps<PersonalPeriodType>
  >(periodOptions[0]);

  const [insightType, setInsightType] =
    useState<PersonalInsightType>('collaboration');
  const [sortType, setSortType] = useState<PersonalSortType>('mostActive');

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
    return getDateParams(dateRange, startDate, endDate);
  }, [dateRange, startDate, endDate]);

  const personalKpiQuery = usePersonalKPI({
    member_id: selectedMember?.value,
    ...dateParams,
  });

  const personalTimeAndCostQuery = usePersonalTimeAndCost({
    member_id: selectedMember?.value,
    ...dateParams,
  });

  const personalTimeRatioQuery = usePersonalTimeRatio({
    member_id: selectedMember?.value,
    ...dateParams,
  });

  const personalParticipantsDistributionQuery =
    usePersonalParticipantsDistribution({
      member_id: selectedMember?.value,
      ...dateParams,
    });

  const personalActivityQuery = usePersonalMemberActivity({
    member_id: selectedMember?.value,
    insight_type: insightType,
    sort_type: sortType,
    ...dateParams,
  });

  const isFetching = [
    membersList.isFetching,
    personalKpiQuery.isFetching,
    personalTimeAndCostQuery.isFetching,
    personalTimeRatioQuery.isFetching,
    personalParticipantsDistributionQuery.isFetching,
    personalActivityQuery.isFetching,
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
    membersList.isFetching && !membersList.isLoading,
    personalKpiQuery.isFetching,
    personalTimeAndCostQuery.isFetching,
    personalTimeRatioQuery.isFetching,
    personalParticipantsDistributionQuery.isFetching,
    personalActivityQuery.isFetching,
  ].some((isFetching) => isFetching);

  useEffect(() => {
    if (shouldShowToast) {
      showToasts();
    }
  }, [shouldShowToast, showToasts]);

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

  const { refreshAllPersonalCharts } = usePersonalChartsRefresh();

  const handleRefresh = () => {
    membersList.refetch();
    refreshAllPersonalCharts();
  };

  const handleMemberChange = (newMember: SelectOptionProps<number> | null) => {
    setSelectedMember(newMember);
  };

  return (
    <>
      <PageHeader
        title="Personal"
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
                  initialStartDate={startDate ?? new Date()}
                  initialEndDate={endDate ?? new Date()}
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
              {(personalKpiQuery.data || []).slice(0, 5).map((kpi) => (
                <KPICard
                  key={kpi.name}
                  title={kpi.title}
                  value={kpi.value}
                  change={kpi.change}
                  className={styles.kpiCard}
                />
              ))}
            </div>

            <div className={styles.smallChartsRow}>
              <div className={styles.smallChart}>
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
                      value: 'one-time',
                      shouldShow: () => true,
                    },
                  ]}
                  leftAxisFormatter={(value: number) => `${value}h`}
                  chartPeriod={timeAndCostChartPeriod}
                  setChartPeriod={setTimeAndCostChartPeriod}
                />
              </div>
              <div className={styles.smallChart}>
                <ParticipantsDistributionChart<PersonalParticipantDistributionData>
                  data={personalParticipantsDistributionQuery.data || []}
                  title="Meetings by Participants"
                  chartPeriod={participantsChartPeriod}
                  setChartPeriod={setParticipantsChartPeriod}
                />
              </div>
            </div>

            <div className={styles.smallChartsRow}>
              <div className={styles.smallChart}>
                <TimeRatioChart
                  data={personalTimeRatioQuery.data || []}
                  title="Meetings Time Ratio"
                  chartPeriod={timeRatioChartPeriod}
                  setChartPeriod={setTimeRatioChartPeriod}
                />
              </div>
              <div className={styles.smallChart}>
                <PersonalInsights
                  data={personalActivityQuery.data || []}
                  title="People collaboration"
                  insightType={insightType}
                  setInsightType={setInsightType}
                  sortType={sortType}
                  setSortType={setSortType}
                  isLoading={personalActivityQuery.isFetching}
                />
              </div>
            </div>
          </>
        )}
      </PageContainer>
    </>
  );
};

export default PersonalAnalyticsPage;
