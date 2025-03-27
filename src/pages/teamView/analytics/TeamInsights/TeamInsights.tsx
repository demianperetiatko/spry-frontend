import React, { useMemo } from 'react';
import { Select } from 'components/forms';
import { Column, DataTable } from 'components/DataTable/DataTable';
import { UserChip } from 'components/features';
import {
  TeamInsightType,
  TeamSortType,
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
import { ChartCard, ChartHeader } from 'components';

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

const getSortOptions = (insightType: TeamInsightType) => {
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

type SortFieldMap = {
  attendees: Record<'mostActive' | 'leastActive', keyof TeamInsightAttendees>;
  organizers: Record<'mostActive' | 'leastActive', keyof TeamInsightOrganizers>;
  collaboration: Record<
    'mostActive' | 'leastActive',
    keyof TeamInsightCollaboration
  >;
  recurringMeetings: Record<
    'mostTimeSpent' | 'leastTimeSpent' | 'mostCancelled',
    keyof TeamInsightRecurringMeetings
  >;
};

type TeamInsightsProps = {
  data:
    | TeamInsightAttendees[]
    | TeamInsightOrganizers[]
    | TeamInsightCollaboration[]
    | TeamInsightRecurringMeetings[];
  insightType: TeamInsightType;
  setInsightType: (type: TeamInsightType) => void;
  sortType: TeamSortType;
  setSortType: (type: TeamSortType) => void;
  title?: string;
  isLoading: boolean;
};

export const TeamInsights = ({
  title,
  data,
  insightType,
  setInsightType,
  sortType,
  setSortType,
  isLoading,
}: TeamInsightsProps): JSX.Element => {
  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;
  const isCostActive = costSettingsData?.cost_is_active;
  const currencySign = getCurrencySign(costSettingsData?.currency || 'USD');

  const sortOptions = useMemo(() => getSortOptions(insightType), [insightType]);

  //remove after sort on backend
  const sortedData = useMemo(() => {
    if (!data) {
      return [];
    }

    const sortedData = [...data];

    const sortFieldMap: SortFieldMap = {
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

    let sortField = sortFieldMap[insightType][sortType];

    const isAscending = ['leastActive', 'leastTimeSpent'].includes(sortType);

    return sortedData.sort((a, b) => {
      const valueA = Number(a[sortField]) || 0;
      const valueB = Number(b[sortField]) || 0;

      return isAscending ? valueA - valueB : valueB - valueA;
    });
  }, [data, insightType, sortType]);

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

  const handleInsightTypeChange = (selected: { value: TeamInsightType }) => {
    setInsightType(selected.value);
    const defaultSort: TeamSortType =
      selected.value === 'recurringMeetings' ? 'mostTimeSpent' : 'mostActive';
    setSortType(defaultSort);
  };

  const handleSortTypeChange = (selected: { value: TeamSortType }) => {
    setSortType(selected.value);
  };

  const renderDataTable = () => {
    switch (insightType) {
      case 'attendees':
        return (
          <DataTable<TeamInsightAttendees>
            data={sortedData as TeamInsightAttendees[]}
            columns={attendeeColumns}
            isLoading={isLoading}
            border={false}
          />
        );
      case 'organizers':
        return (
          <DataTable<TeamInsightOrganizers>
            data={sortedData as TeamInsightOrganizers[]}
            columns={organizerColumns}
            isLoading={isLoading}
            border={false}
          />
        );
      case 'collaboration':
        return (
          <DataTable<TeamInsightCollaboration>
            data={sortedData as TeamInsightCollaboration[]}
            columns={collaborationColumns}
            isLoading={isLoading}
            border={false}
          />
        );
      case 'recurringMeetings':
        return (
          <DataTable<TeamInsightRecurringMeetings>
            data={sortedData as TeamInsightRecurringMeetings[]}
            columns={recurringColumns}
            isLoading={isLoading}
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
        title={title}
        actions={insightActions}
        className={styles.insightsHeader}
      />
      <div className={styles.insightsTable}>{renderDataTable()}</div>
    </ChartCard>
  );
};
