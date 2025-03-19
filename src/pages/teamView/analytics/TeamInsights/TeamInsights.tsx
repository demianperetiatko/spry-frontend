import React, { useEffect, useMemo, useState } from 'react';
import { Select } from 'components/forms';
import { Column, DataTable } from 'components/DataTable/DataTable';
import { UserChip } from 'components/features';
import { useTeamMemberActivity } from 'globals/hooks/useTeamChart';
import { TeamMemberStats } from 'globals/services/teamChartService';

import styles from './TeamInsights.module.scss';
import { formatTimeAsMinutes } from 'globals/utils/formatTimeAsMinutes';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { formatPercentage } from 'globals/utils/formatPercentage';

type InsightType = 'attendees' | 'organizers' | 'collaboration' | 'recurring';
type SortType =
  | 'mostActive'
  | 'leastActive'
  | 'mostTimeSpent'
  | 'leastTimeSpent'
  | 'mostCancelled';

const insightOptions = [
  {
    options: [
      { label: 'Meetings attendees', value: 'attendees' },
      { label: 'Meetings organizers', value: 'organizers' },
    ],
  },
  {
    options: [{ label: 'Teams collaboration', value: 'collaboration' }],
  },
  {
    options: [{ label: 'Recurring meetings', value: 'recurring' }],
  },
];

const getSortOptions = (insightType: InsightType) => {
  if (insightType === 'recurring') {
    return [
      { label: 'Most time spent', value: 'mostTimeSpent' },
      { label: 'Least time spent', value: 'leastTimeSpent' },
      { label: 'Most cancelled', value: 'mostCancelled' },
    ];
  }

  return [
    { label: 'Most active', value: 'mostActive' },
    { label: 'Least active', value: 'leastActive' },
  ];
};

type TeamInsightsProps = {
  teamId: number;
  dateParams: {
    start_date: string;
    end_date: string;
  };
  insightType: InsightType;
  setInsightType: (type: InsightType) => void;
  sortType: SortType;
  setSortType: (type: SortType) => void;
};

export const TeamInsights = ({
  teamId,
  dateParams,
  insightType,
  setInsightType,
  sortType,
  setSortType,
}: TeamInsightsProps): JSX.Element => {
  const sortOptions = useMemo(() => getSortOptions(insightType), [insightType]);

  const { start_date, end_date } = dateParams;

  const queryParams = useMemo(
    () => ({
      team_id: teamId,
      insight_type: insightType,
      sort_type: sortType,
      start_date,
      end_date,
    }),
    [teamId, insightType, sortType, start_date, end_date],
  );

  const memberActivityQuery = useTeamMemberActivity(queryParams);

  //remove after sort on backend
  const sortedData = useMemo(() => {
    if (!memberActivityQuery.data) {
      return [];
    }

    const data = [...memberActivityQuery.data];

    const sortFieldMap = {
      attendees: {
        mostActive: 'time_on_meetings',
        leastActive: 'time_on_meetings',
      },
      organizers: {
        mostActive: 'organized_meetings',
        leastActive: 'organized_meetings',
      },
      collaboration: {
        mostActive: 'collaboration_time',
        leastActive: 'collaboration_time',
      },
      recurring: {
        mostTimeSpent: 'total_time',
        leastTimeSpent: 'total_time',
        mostCancelled: 'cancellation_rate',
      },
    };

    let sortField: keyof TeamMemberStats;
    sortField = sortFieldMap[insightType][sortType];

    const isAscending = ['leastActive', 'leastTimeSpent'].includes(sortType);

    return data.sort((a, b) => {
      const valueA = Number(a[sortField]) || 0;
      const valueB = Number(b[sortField]) || 0;

      return isAscending ? valueA - valueB : valueB - valueA;
    });
  }, [memberActivityQuery.data, sortType, insightType]);

  const attendeeColumns: Column<TeamMemberStats>[] = [
    {
      key: 'name',
      header: 'Name',
      align: 'left',
      render: (_, attendee) => (
        <UserChip
          userName={attendee.name}
          userPic={attendee.photo_url}
          email={attendee.email}
        />
      ),
    },
    {
      key: 'time_on_meetings',
      header: 'Time on meetings',
      align: 'right',
      render: (_, attendee) => formatTimeAsMinutes(attendee.time_on_meetings),
    },
    {
      key: 'meetings_cost',
      header: 'Meetings cost',
      align: 'right',
      render: (_, attendee) => formatCurrency(attendee.meetings_cost),
    },
    {
      key: 'meetings_time_ratio',
      header: 'Meetings time ratio',
      align: 'right',
      render: (_, attendee) => formatPercentage(attendee.meetings_time_ratio),
    },
  ];

  const organizerColumns: Column<TeamMemberStats>[] = [
    {
      key: 'name',
      header: 'Name',
      align: 'left',
      render: (_, attendee) => (
        <UserChip
          userName={attendee.name}
          userPic={attendee.photo_url}
          email={attendee.email}
        />
      ),
    },
    {
      key: 'organized_meetings',
      header: 'Organized meetings',
      align: 'right',
    },
  ];

  const collaborationColumns: Column<TeamMemberStats>[] = [
    {
      key: 'team',
      header: 'Team',
      align: 'left',
    },
    {
      key: 'name',
      header: 'Manager',
      align: 'left',
      render: (_, attendee) => (
        <UserChip
          userName={attendee.name}
          userPic={attendee.photo_url}
          email={attendee.email}
        />
      ),
    },
    {
      key: 'collaboration_time',
      header: 'Collaboration time',
      align: 'right',
      render: (_, attendee) => formatTimeAsMinutes(attendee.collaboration_time),
    },
    {
      key: 'collaboration_cost',
      header: 'Collaboration cost',
      align: 'right',
      render: (_, attendee) => formatCurrency(attendee.collaboration_cost),
    },
  ];

  const recurringColumns: Column<TeamMemberStats>[] = [
    {
      key: 'team',
      header: 'Team',
      align: 'left',
      render: (_, { meeting_name, meeting_recurring, meeting_duration }) => (
        <div className={styles.teamInfo}>
          <span className={styles.teamName}>{meeting_name}</span>
          <span className={styles.meetingDetails}>
            {meeting_recurring} •{' '}
            {meeting_duration ? formatTimeAsMinutes(meeting_duration) : '-'}
          </span>
        </div>
      ),
    },
    {
      key: 'attendees',
      header: 'Attendees',
      align: 'right',
    },
    {
      key: 'cancellation_rate',
      header: 'Cancellation rate',
      align: 'right',
      render: (_, item) => formatPercentage(item.cancellation_rate),
    },
    {
      key: 'total_time',
      header: 'Total time',
      align: 'right',
      render: (_, item) => formatTimeAsMinutes(item.total_time),
    },
    {
      key: 'total_cost',
      header: 'Total cost',
      align: 'right',
      render: (_, item) => formatCurrency(item.total_cost),
    },
  ];

  const columnsMap: Record<InsightType, Column<TeamMemberStats>[]> = {
    attendees: attendeeColumns,
    organizers: organizerColumns,
    collaboration: collaborationColumns,
    recurring: recurringColumns,
  };

  const handleInsightTypeChange = (selected: { value: InsightType }) => {
    setInsightType(selected.value);
    const defaultSort: SortType =
      selected.value === 'recurring' ? 'mostTimeSpent' : 'mostActive';
    setSortType(defaultSort);
  };

  const handleSortTypeChange = (selected: { value: SortType }) => {
    setSortType(selected.value);
  };

  return (
    <div className={styles.insights}>
      <div className={styles.insightsHeader}>
        <h3>Insights:</h3>
        <div className={styles.insightsParams}>
          <Select
            options={insightOptions}
            value={insightOptions
              .flatMap((group) => group.options)
              .find((option) => option.value === insightType)}
            onChange={handleInsightTypeChange}
            menuPlacement="bottom"
            menuPosition="fixed"
            formatGroupLabel={() => null}
          />
          <Select
            options={sortOptions}
            value={sortOptions.find((opt) => opt.value === sortType)}
            onChange={handleSortTypeChange}
            menuPlacement="bottom"
            menuPosition="fixed"
          />
        </div>
      </div>

      <div className={styles.insightsTable}>
        <DataTable
          data={sortedData || []}
          columns={columnsMap[insightType]}
          isLoading={memberActivityQuery.isPending}
          border={false}
        />
      </div>
    </div>
  );
};
