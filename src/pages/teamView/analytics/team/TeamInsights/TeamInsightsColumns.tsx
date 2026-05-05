import { Column } from 'components/DataTable/DataTable';
import { UserChip } from 'components/features';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { formatPercentage } from 'globals/utils/formatPercentage';
import {
  TeamInsightAttendee,
  TeamInsightOrganizer,
  TeamInsightCollaboration,
  TeamInsightRecurringMeetings,
} from 'globals/services/teamChartServiceTypes';

import styles from './TeamInsights.module.scss';
import { formatTime } from 'globals/utils/formatTime';

const getAttendeeColumns = (
  isCostActive: boolean,
  currency: string,
): Column<TeamInsightAttendee>[] => {
  const baseColumns: Column<TeamInsightAttendee>[] = [
    {
      key: 'member_profile.email',
      header: 'Name',
      align: 'left',
      sortable: true,
      render: (_, attendee) => (
        <UserChip
          userName={attendee.member_profile?.name}
          userPic={attendee.member_profile?.photo_url}
          email={attendee.member_profile?.email}
        />
      ),
    },
    {
      key: 'time',
      header: 'Time on meetings',
      align: 'right',
      sortable: true,
      render: (time) => formatTime(Number(time)),
    },
    {
      key: 'ratio',
      header: 'Meetings time ratio',
      align: 'right',
      sortable: true,
      render: (ratio: number | undefined) => `${formatPercentage(ratio)}`,
    },
  ];

  if (isCostActive) {
    baseColumns.splice(2, 0, {
      key: 'cost',
      header: 'Meetings cost',
      align: 'right',
      sortable: true,
      render: (cost) => formatCurrency(Number(cost), currency),
    });
  }

  return baseColumns;
};

const getOrganizerColumns = (): Column<TeamInsightOrganizer>[] => [
  {
    key: 'member_profile.email',
    header: 'Name',
    align: 'left',
    sortable: true,
    render: (_, organizer) => (
      <UserChip
        userName={organizer.member_profile?.name}
        userPic={organizer.member_profile?.photo_url}
        email={organizer.member_profile?.email}
      />
    ),
  },
  {
    key: 'count',
    header: 'Organized meetings',
    align: 'right',
    sortable: true,
  },
  {
    key: 'meetings_time',
    header: 'Meetings time',
    align: 'right',
    sortable: true,
    render: (time) => formatTime(Number(time)),
  },
  {
    key: 'recurring_meetings_percent',
    header: 'Recurring meetings',
    align: 'right',
    sortable: true,
    render: (ratio: number | undefined) => `${formatPercentage(ratio)}`,
  },
  {
    key: 'avg_attendees',
    header: 'People on calls (Avg.)',
    align: 'right',
    sortable: true,
  },
  {
    key: 'meetings_wo_agenda_percent',
    header: 'Meetings w/o agenda',
    align: 'right',
    sortable: true,
    render: (ratio: number | undefined) => `${formatPercentage(ratio)}`,
  },
];

const getCollaborationColumns = (
  isCostActive: boolean,
  currencySign: string,
): Column<TeamInsightCollaboration>[] => {
  const columns: Column<TeamInsightCollaboration>[] = [
    {
      key: 'team_name',
      header: 'Team',
      align: 'left',
      sortable: true,
      render: (value: string) => (
        <span className={styles.truncateText}>{value}</span>
      ),
    },
    {
      key: 'team_manager_profile.email',
      header: 'Manager',
      align: 'left',
      width: '280px',
      sortable: true,
      render: (_, collaboration) => (
        <UserChip
          userName={collaboration.team_manager_profile?.name}
          userPic={collaboration.team_manager_profile?.photo_url}
          email={collaboration.team_manager_profile?.email}
        />
      ),
    },
    {
      key: 'collab_time',
      header: 'Collaboration time',
      align: 'right',
      sortable: true,
      render: (time) => formatTime(Number(time)),
    },
  ];

  if (isCostActive) {
    columns.push({
      key: 'collab_cost',
      header: 'Collaboration cost',
      align: 'right',
      sortable: true,
      render: (collab_cost) =>
        formatCurrency(Number(collab_cost), currencySign),
    });
  }

  return columns;
};

const getRecurringColumns = (
  isCostActive: boolean,
  currencySign: string,
): Column<TeamInsightRecurringMeetings>[] => {
  return [
    {
      key: 'meeting_profile.name',
      header: 'Meetings',
      align: 'left',
      sortable: true,
      render: (_, recurring) => (
        <div className={styles.teamInfo}>
          <span className={styles.teamName}>
            {recurring.meeting_profile?.name}
          </span>
          <span className={styles.meetingDetails}>
            {recurring.meeting_profile?.recurring_type}
            {recurring.meeting_profile.duration &&
              ` • ${recurring.meeting_profile?.duration}`}
          </span>
        </div>
      ),
    },
    {
      key: 'attendees',
      header: 'Attendees',
      align: 'right',
      sortable: true,
    },
    {
      key: 'total_time',
      header: 'Total time',
      align: 'right',
      sortable: true,
      render: (time) => formatTime(Number(time)),
    },
    ...(isCostActive
      ? [
          {
            key: 'total_cost',
            header: 'Total cost',
            align: 'right',
            sortable: true,
            render: (total_cost) =>
              formatCurrency(Number(total_cost), currencySign),
          } as Column<TeamInsightRecurringMeetings>,
        ]
      : []),
    {
      key: 'cancellation_rate',
      header: 'Cancellation',
      align: 'right',
      sortable: true,
      render: (cancellation_rate) =>
        formatPercentage(Number(cancellation_rate)),
    },
  ];
};

type ColumnGetter<T> = (
  isCostActive: boolean,
  currencySign: string,
) => Column<T>[];

export const columnsMap: {
  attendees: ColumnGetter<TeamInsightAttendee>;
  organizers: ColumnGetter<TeamInsightOrganizer>;
  teams_collab: ColumnGetter<TeamInsightCollaboration>;
  recurring_meetings: ColumnGetter<TeamInsightRecurringMeetings>;
} = {
  attendees: getAttendeeColumns,
  organizers: getOrganizerColumns,
  teams_collab: getCollaborationColumns,
  recurring_meetings: getRecurringColumns,
};

export {
  getAttendeeColumns,
  getOrganizerColumns,
  getCollaborationColumns,
  getRecurringColumns,
};
