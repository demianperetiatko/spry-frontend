import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Select, Button } from 'components/forms';
import { DatePicker, Tooltip } from 'components';
import { format, startOfWeek, startOfMonth, subDays } from 'date-fns';
import { KPICard } from '../KPICard/KPICard';
import { TeamTimeAndCostChart } from '../charts/TimeAndCostChart';
import { TimeRatioChart } from '../charts/TimeRatioChart';
import { ParticipantsDistributionChart } from '../charts/ParticipantsDistributionChart';
import { PageContainer, PageHeader } from 'components';
import { periodOptions } from '../charts/chartHelpers';
import { useUpdatingToastSequentially } from 'globals/hooks/useUpdatingToastSequentially';
import { useMembers } from 'globals/hooks/useMembers';
import {
  PersonalInsightType,
  PersonalSortType,
  PersonalPeriodType,
  PersonalParticipantDistributionData,
} from 'globals/services/personalChartService';
import { PersonalInsights } from '../PersonalInsights/PersonalInsights';
import {
  usePersonalKPI,
  usePersonalTimeAndCost,
  usePersonalTimeRatio,
  usePersonalParticipantsDistribution,
  usePersonalActivity,
} from 'globals/hooks/usePersonalChart';

import styles from './PersonalAnalyticsPage.module.scss';

type SelectOption<T> = {
  label: string;
  value: T;
};

const dateRangeOptions: {
  label?: string;
  options: SelectOption<number | string>[];
}[] = [
  {
    options: [
      { label: 'Current week', value: 'current_week' },
      { label: 'Current month', value: 'current_month' },
    ],
  },
  {
    options: [
      { label: 'Last 7 days', value: 7 },
      { label: 'Last 14 days', value: 14 },
      { label: 'Last 30 days', value: 30 },
    ],
  },
  {
    options: [
      { label: 'Next 7 days', value: -7 },
      { label: 'Next 14 days', value: -14 },
      { label: 'Next 30 days', value: -30 },
    ],
  },
  {
    options: [{ label: 'Custom period', value: 'custom' }],
  },
];

const getDateParams = (
  dateRange: { label: string; value: number | string },
  startDate?: Date | null,
  endDate?: Date | null,
) => {
  const today = new Date();

  switch (dateRange.value) {
    case 'custom':
      if (startDate && endDate) {
        return {
          start_date: format(startDate, 'yyyy-MM-dd'),
          end_date: format(endDate, 'yyyy-MM-dd'),
        };
      } else {
        return {
          start_date: format(today, 'yyyy-MM-dd'),
          end_date: format(today, 'yyyy-MM-dd'),
        };
      }

    case 'current_week':
      const weekStart = startOfWeek(today, { weekStartsOn: 1 });
      return {
        start_date: format(weekStart, 'yyyy-MM-dd'),
        end_date: format(today, 'yyyy-MM-dd'),
      };

    case 'current_month':
      const monthStart = startOfMonth(today);
      return {
        start_date: format(monthStart, 'yyyy-MM-dd'),
        end_date: format(today, 'yyyy-MM-dd'),
      };

    default:
      if (typeof dateRange.value === 'number') {
        const startDate = subDays(today, dateRange.value);
        return {
          start_date: format(startDate, 'yyyy-MM-dd'),
          end_date: format(today, 'yyyy-MM-dd'),
        };
      }

      return {
        start_date: format(today, 'yyyy-MM-dd'),
        end_date: format(today, 'yyyy-MM-dd'),
      };
  }
};

const formatDate = (date: Date | null) => {
  if (!date) return '';
  return format(date, 'MMM dd, yyyy');
};

const PersonalAnalyticsPage = (): JSX.Element => {
  const [dateRange, setDateRange] = useState<SelectOption<number | string>>(
    dateRangeOptions[0].options[1],
  );
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [timeAndCostChartPeriod, setTimeAndCostChartPeriod] = useState<
    SelectOption<PersonalPeriodType>
  >(periodOptions[0]);

  const [timeRatioChartPeriod, setTimeRatioChartPeriod] = useState<
    SelectOption<PersonalPeriodType>
  >(periodOptions[0]);

  const [participantsChartPeriod, setParticipantsChartPeriod] = useState<
    SelectOption<PersonalPeriodType>
  >(periodOptions[0]);

  const [insightType, setInsightType] =
    useState<PersonalInsightType>('collaboration');
  const [sortType, setSortType] = useState<PersonalSortType>('mostActive');

  const isInitialLoadRef = useRef(true);

  const [selectedMember, setSelectedMember] =
    useState<SelectOption<number> | null>(null);
  const { membersList } = useMembers();
  const memberOptions = useMemo(() => {
    return membersList?.data
      ?.filter((member) => member.status !== 'pending')
      .map((member) => ({
        label: member.name,
        value: member.id,
      }));
  }, [membersList]);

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

  const personalActivityQuery = usePersonalActivity({
    member_id: selectedMember?.value,
    insight_type: insightType,
    sort_type: sortType,
    ...dateParams,
  });

  const isPending = [
    membersList.isPending,
    personalKpiQuery.isPending,
    personalTimeAndCostQuery.isPending,
    personalTimeRatioQuery.isPending,
    personalParticipantsDistributionQuery.isPending,
    personalActivityQuery.isPending,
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
    membersList.refetch();
    personalKpiQuery.refetch();
    personalTimeAndCostQuery.refetch();
    personalTimeRatioQuery.refetch();
    personalParticipantsDistributionQuery.refetch();
    personalActivityQuery.refetch();
    showToasts();
  };

  const handleMemberChange = (newMember: SelectOption<number> | null) => {
    setSelectedMember(newMember);
    if (newMember) {
      showToasts();
    }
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
              disabled={isPending}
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
                  mode="time"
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
                  isLoading={personalActivityQuery.isPending}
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
