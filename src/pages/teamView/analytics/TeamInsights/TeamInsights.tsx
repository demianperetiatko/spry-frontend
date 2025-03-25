import React, { useMemo } from 'react';
import { Select } from 'components/forms';
import { Column, DataTable } from 'components/DataTable/DataTable';
import { UserChip } from 'components/features';
import { useTeamMemberActivity } from 'globals/hooks/useTeamChart';
import {
  InsightType,
  SortType,
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightCollaboration,
  TeamInsightRecurringMeetings,
} from 'globals/services/teamChartService';
import { useOrganization } from 'globals/hooks';

import styles from './TeamInsights.module.scss';
import { formatTimeAsMinutes } from 'globals/utils/formatTimeAsMinutes';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { formatPercentage } from 'globals/utils/formatPercentage';
import { getCurrencySign } from 'globals/utils/getCurrencySign';
import { ChartCard } from '../../../../components/ChartCard/ChartCard';
import { ChartHeader } from '../../../../components/ChartHeader/ChartHeader';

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
    options: [{ label: 'Recurring meetings', value: 'recurringMeetings' }],
  },
];

const getSortOptions = (insightType: InsightType) => {
  if (insightType === 'recurringMeetings') {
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
  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;
  const isCostActive = costSettingsData?.cost_is_active;
  const currencySign = getCurrencySign(costSettingsData?.currency || 'USD');

  const sortOptions = useMemo(() => getSortOptions(insightType), [insightType]);

  const memberActivityQuery = useTeamMemberActivity({
    team_id: teamId,
    insight_type: insightType,
    sort_type: sortType,
    ...dateParams,
  });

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
      recurringMeetings: {
        mostTimeSpent: 'total_time',
        leastTimeSpent: 'total_time',
        mostCancelled: 'cancellation_rate',
      },
    };

    let sortField:
      | keyof TeamInsightAttendees
      | keyof TeamInsightOrganizers
      | keyof TeamInsightCollaboration
      | keyof TeamInsightRecurringMeetings;
    sortField = sortFieldMap[insightType][sortType];

    const isAscending = ['leastActive', 'leastTimeSpent'].includes(sortType);

    return data.sort((a, b) => {
      const valueA = Number(a[sortField]) || 0;
      const valueB = Number(b[sortField]) || 0;

      return isAscending ? valueA - valueB : valueB - valueA;
    });
  }, [memberActivityQuery.data, sortType, insightType]);

  const attendeeColumns: Column<TeamInsightAttendees>[] = [
    {
      key: 'member.name',
      header: 'Name',
      align: 'left',
      render: (_, attendee) => (
        <UserChip
          userName={attendee.member.name}
          userPic={attendee.member.photo_url}
          email={attendee.member.email}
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
      key: 'meetings_time_ratio',
      header: 'Meetings time ratio',
      align: 'right',
      render: (_, attendee) => formatPercentage(attendee.meetings_time_ratio),
    },
  ];

  if (isCostActive) {
    attendeeColumns.splice(2, 0, {
      key: 'meetings_cost',
      header: 'Meetings cost',
      align: 'right',
      render: (_, attendee) =>
        formatCurrency(attendee.meetings_cost, currencySign),
    });
  }

  const organizerColumns: Column<TeamInsightOrganizers>[] = [
    {
      key: 'manager.name',
      header: 'Name',
      align: 'left',
      render: (_, organizer) => (
        <UserChip
          userName={organizer.manager.name}
          userPic={organizer.manager.photo_url}
          email={organizer.manager.email}
        />
      ),
    },
    {
      key: 'organized_meetings',
      header: 'Organized meetings',
      align: 'right',
    },
  ];

  const collaborationColumns: Column<TeamInsightCollaboration>[] = [
    {
      key: 'team_name',
      header: 'Team',
      align: 'left',
    },
    {
      key: 'manager.name',
      header: 'Manager',
      align: 'left',
      render: (_, collaboration) => (
        <UserChip
          userName={collaboration.manager.name}
          userPic={collaboration.manager.photo_url}
          email={collaboration.manager.email}
        />
      ),
    },
    {
      key: 'collaboration_time',
      header: 'Collaboration time',
      align: 'right',
      render: (_, collaboration) =>
        formatTimeAsMinutes(collaboration.collaboration_time),
    },
  ];

  if (isCostActive) {
    collaborationColumns.push({
      key: 'collaboration_cost',
      header: 'Collaboration cost',
      align: 'right',
      render: (_, collaboration) =>
        formatCurrency(collaboration.collaboration_cost, currencySign),
    });
  }

  const recurringColumns: Column<TeamInsightRecurringMeetings>[] = [
    {
      key: 'meeting.name',
      header: 'Team',
      align: 'left',
      render: (_, recurring) => (
        <div className={styles.teamInfo}>
          <span className={styles.teamName}>{recurring.meeting.name}</span>
          <span className={styles.meetingDetails}>
            {recurring.meeting.recurring} •{' '}
            {recurring.meeting.duration
              ? formatTimeAsMinutes(recurring.meeting.duration)
              : '-'}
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
  ];

  if (isCostActive) {
    recurringColumns.push({
      key: 'total_cost',
      header: 'Total cost',
      align: 'right',
      render: (_, item) => formatCurrency(item.total_cost, currencySign),
    });
  }

  const handleInsightTypeChange = (selected: { value: InsightType }) => {
    setInsightType(selected.value);
    const defaultSort: SortType =
      selected.value === 'recurringMeetings' ? 'mostTimeSpent' : 'mostActive';
    setSortType(defaultSort);
  };

  const handleSortTypeChange = (selected: { value: SortType }) => {
    setSortType(selected.value);
  };

  const renderDataTable = () => {
    switch (insightType) {
      case 'attendees':
        return (
          <DataTable<TeamInsightAttendees>
            data={sortedData as TeamInsightAttendees[]}
            columns={attendeeColumns}
            isLoading={memberActivityQuery.isPending}
            border={false}
          />
        );
      case 'organizers':
        return (
          <DataTable<TeamInsightOrganizers>
            data={sortedData as TeamInsightOrganizers[]}
            columns={organizerColumns}
            isLoading={memberActivityQuery.isPending}
            border={false}
          />
        );
      case 'collaboration':
        return (
          <DataTable<TeamInsightCollaboration>
            data={sortedData as TeamInsightCollaboration[]}
            columns={collaborationColumns}
            isLoading={memberActivityQuery.isPending}
            border={false}
          />
        );
      case 'recurringMeetings':
        return (
          <DataTable<TeamInsightRecurringMeetings>
            data={sortedData as TeamInsightRecurringMeetings[]}
            columns={recurringColumns}
            isLoading={memberActivityQuery.isPending}
            border={false}
          />
        );
      default:
        return null;
    }
  };

  const insightActions = (
    <>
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
    </>
  );

  return (
    <ChartCard className={styles.insights}>
      <ChartHeader
        title="Insights:"
        actions={insightActions}
        className={styles.insightsHeader}
      />
      <div className={styles.insightsTable}>{renderDataTable()}</div>
    </ChartCard>
  );
};
