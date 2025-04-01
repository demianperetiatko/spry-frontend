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
      render: (time_on_meetings) =>
        formatTimeAsMinutes(Number(time_on_meetings)),
    },
    {
      key: 'meetings_time_ratio',
      header: 'Meetings time ratio',
      align: 'right',
      render: (meetings_time_ratio) =>
        formatPercentage(Number(meetings_time_ratio)),
    },
  ];

  if (isCostActive) {
    baseColumns.splice(2, 0, {
      key: 'meetings_cost',
      header: 'Meetings cost',
      align: 'right',
      render: (meetings_cost) =>
        formatCurrency(Number(meetings_cost), currencySign),
    });
  }

  return baseColumns;
};

const getOrganizerColumns = (): Column<TeamInsightOrganizers>[] => [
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

const getCollaborationColumns = (
  isCostActive: boolean,
  currencySign: string,
): Column<TeamInsightCollaboration>[] => {
  const columns: Column<TeamInsightCollaboration>[] = [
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
      render: (collaboration_time) =>
        formatTimeAsMinutes(Number(collaboration_time)),
    },
  ];

  if (isCostActive) {
    columns.push({
      key: 'collaboration_cost',
      header: 'Collaboration cost',
      align: 'right',
      render: (collaboration_cost) =>
        formatCurrency(Number(collaboration_cost), currencySign),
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
      render: (cancellation_rate) =>
        formatPercentage(Number(cancellation_rate)),
    },
    {
      key: 'total_time',
      header: 'Total time',
      align: 'right',
      render: (total_time) => formatTimeAsMinutes(Number(total_time)),
    },
  ];

  if (isCostActive) {
    columns.push({
      key: 'total_cost',
      header: 'Total cost',
      align: 'right',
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
  collaboration: ColumnGetter<TeamInsightCollaboration>;
  recurringMeetings: ColumnGetter<TeamInsightRecurringMeetings>;
} = {
  attendees: getAttendeeColumns,
  organizers: getOrganizerColumns,
  collaboration: getCollaborationColumns,
  recurringMeetings: getRecurringColumns,
};

export {
  getAttendeeColumns,
  getOrganizerColumns,
  getCollaborationColumns,
  getRecurringColumns,
};
