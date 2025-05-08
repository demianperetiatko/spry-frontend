import { Column } from 'components/DataTable/DataTable';
import { UserChip } from 'components/features';
import { formatTimeAsMinutes } from 'globals/utils/formatTimeAsMinutes';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { formatPercentage } from 'globals/utils/formatPercentage';
import {
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightCollaboration,
  TeamInsightRecurringMeetings,
} from 'globals/services/teamChartServiceTypes';

import styles from './TeamInsights.module.scss';

const getAttendeeColumns = (
  isCostActive: boolean,
  currencySign: string,
): Column<TeamInsightAttendees>[] => {
  const baseColumns: Column<TeamInsightAttendees>[] = [
    {
      key: 'member_profile.email',
      header: 'Name',
      align: 'left',
      sortable: true,
      render: (_, attendee) => (
        <UserChip
          userName={attendee.member_profile.name}
          userPic={attendee.member_profile.photo_url}
          email={attendee.member_profile.email}
        />
      ),
    },
    {
      key: 'time',
      header: 'Time on meetings',
      align: 'right',
      sortable: true,
      render: (time) => formatTimeAsMinutes(Number(time) * 60),
    },
    {
      key: 'ratio',
      header: 'Meetings time ratio',
      align: 'right',
      sortable: true,
      render: (ratio) => `${Number(ratio).toFixed(2)}%`,
    },
  ];

  if (isCostActive) {
    baseColumns.splice(2, 0, {
      key: 'cost',
      header: 'Meetings cost',
      align: 'right',
      sortable: true,
      render: (cost) => formatCurrency(Number(cost), currencySign),
    });
  }

  return baseColumns;
};

const getOrganizerColumns = (): Column<TeamInsightOrganizers>[] => [
  {
    key: 'member_profile.email',
    header: 'Name',
    align: 'left',
    sortable: true,
    render: (_, organizer) => (
      <UserChip
        userName={organizer.member_profile.name}
        userPic={organizer.member_profile.photo_url}
        email={organizer.member_profile.email}
      />
    ),
  },
  {
    key: 'count',
    header: 'Organized meetings',
    align: 'right',
    sortable: true,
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
    },
    {
      key: 'team_manager_profile.email',
      header: 'Manager',
      align: 'left',
      sortable: true,
      render: (_, collaboration) => (
        <UserChip
          userName={collaboration.team_manager_profile.name}
          userPic={collaboration.team_manager_profile.photo_url}
          email={collaboration.team_manager_profile.email}
        />
      ),
    },
    {
      key: 'collab_time',
      header: 'Collaboration time',
      align: 'right',
      sortable: true,
      render: (collab_time) => formatTimeAsMinutes(Number(collab_time) * 60),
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
  const columns: Column<TeamInsightRecurringMeetings>[] = [
    {
      key: 'meeting_profile.name',
      header: 'Meeting',
      align: 'left',
      sortable: true,
      render: (_, recurring) => (
        <div className={styles.teamInfo}>
          <span className={styles.teamName}>
            {recurring.meeting_profile.name}
          </span>
          <span className={styles.meetingDetails}>
            {recurring.meeting_profile.recurring_type}
            {recurring.meeting_profile.duration &&
              ` • ${formatTimeAsMinutes(
                Number(recurring.meeting_profile.duration) * 60,
              )}`}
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
      key: 'cancellation_rate',
      header: 'Cancellation rate',
      align: 'right',
      sortable: true,
      render: (cancellation_rate) =>
        formatPercentage(Number(cancellation_rate)),
    },
    {
      key: 'total_time',
      header: 'Total time',
      align: 'right',
      sortable: true,
      render: (total_time) => formatTimeAsMinutes(Number(total_time) * 60),
    },
  ];

  if (isCostActive) {
    columns.push({
      key: 'total_cost',
      header: 'Total cost',
      align: 'right',
      sortable: true,
      render: (total_cost) => formatCurrency(Number(total_cost), currencySign),
    });
  }

  return columns;
};

type ColumnGetter<T> = (
  isCostActive: boolean,
  currencySign: string,
) => Column<T>[];

export const columnsMap: {
  attendees: ColumnGetter<TeamInsightAttendees>;
  organizers: ColumnGetter<TeamInsightOrganizers>;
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
