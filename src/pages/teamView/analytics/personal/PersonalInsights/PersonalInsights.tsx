import React, { useMemo } from 'react';
import { Column, DataTable, KeyPath } from 'components/DataTable/DataTable';
import { UserChip } from 'components/features';
import { ChartCard, ChartHeader } from 'components';
import {
  PersonalInsightCollaboration,
  PersonalInsightType,
  PersonalInsightRecurringMeetings,
} from 'globals/services/personalChartServiceTypes';

import styles from './PersonalInsights.module.scss';
import { Tabs } from 'components/navigation';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { formatPercentage } from 'globals/utils/formatPercentage';
import { useOrganization, usePermissions } from 'globals/hooks';
import { PERMISSIONS } from 'globals/constants/permissions';

import { SortDirection } from 'components/DataTable/useSortedData';
import { formatTime } from 'globals/utils/formatTime';

type PersonalInsightsProps = {
  data: PersonalInsightCollaboration[] | PersonalInsightRecurringMeetings[];
  isLoading: boolean;
  type: PersonalInsightType;
  onTypeChange: (type: PersonalInsightType) => void;
  sortConfig: {
    key:
      | KeyPath<PersonalInsightCollaboration>
      | KeyPath<PersonalInsightRecurringMeetings>;
    direction: SortDirection;
  };
  onSort: (
    key:
      | KeyPath<PersonalInsightCollaboration>
      | KeyPath<PersonalInsightRecurringMeetings>,
    direction: SortDirection,
  ) => void;
};

const insightTabs = [
  { label: 'People collaboration', value: 'collaboration' },
  { label: 'Recurring meetings', value: 'recurring_meetings' },
];

export const PersonalInsights = ({
  data,
  type,
  onTypeChange,
  sortConfig,
  onSort,
  isLoading,
}: PersonalInsightsProps): JSX.Element => {
  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;
  const { hasPermission } = usePermissions();
  const isCostActive =
    (costSettingsData?.cost_is_active ?? false) &&
    hasPermission(PERMISSIONS.FINANCE_VIEW);
  const currency = costSettingsData?.currency_code ?? 'USD';

  const collaborationColumns: Column<PersonalInsightCollaboration>[] = [
    {
      key: 'member_profile',
      header: 'Name',
      align: 'left',
      sortable: true,
      render: (_, attendee) => (
        <UserChip
          userName={attendee?.member_profile?.name || attendee?.email}
          userPic={attendee?.member_profile?.photo_url}
          email={attendee?.member_profile?.email}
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

  const getRecurringColumns = (
    isCostActive: boolean,
    currency: string,
  ): Column<PersonalInsightRecurringMeetings>[] => {
    const columns: Column<PersonalInsightRecurringMeetings>[] = [
      {
        key: 'meeting_profile.name',
        header: 'Team',
        align: 'left',
        sortable: true,
        render: (_, recurring) => (
          <div className={styles.teamInfo}>
            <span className={styles.teamName}>
              {recurring.meeting_profile?.name}
            </span>
            <span className={styles.meetingDetails}>
              {recurring.meeting_profile?.recurring_type}
              {recurring.meeting_profile?.duration &&
                ` • ${recurring.meeting_profile?.duration}`}
            </span>
          </div>
        ),
      },
      {
        key: 'total_time',
        header: 'Total time',
        align: 'right',
        sortable: true,
        render: (time) => formatTime(Number(time)),
      },
      {
        key: 'cancellation_rate',
        header: 'Cancellation rate',
        align: 'right',
        sortable: true,
        render: (cancellation_rate) =>
          formatPercentage(Number(cancellation_rate)),
      },
    ];

    if (isCostActive) {
      columns.splice(-1, 0, {
        key: 'total_cost',
        header: 'Total cost',
        align: 'right',
        sortable: true,
        render: (total_cost) => formatCurrency(Number(total_cost), currency),
      });
    }

    return columns;
  };

  const recurringColumns = useMemo(() => {
    return getRecurringColumns(isCostActive, currency);
  }, [isCostActive, currency]);

  const renderDataTable = () => {
    switch (type) {
      case 'collaboration':
        return (
          <DataTable<PersonalInsightCollaboration>
            data={data as PersonalInsightCollaboration[]}
            columns={collaborationColumns}
            isLoading={isLoading}
            border={false}
            className={styles.dataTable}
            defaultSortConfig={{
              key: sortConfig.key as KeyPath<PersonalInsightCollaboration>,
              direction: sortConfig.direction,
            }}
            useLocalSort={false}
            onSort={onSort}
            noDataMessage="There aren’t any meeting organised for this period."
          />
        );
      case 'recurring_meetings':
        return (
          <DataTable<PersonalInsightRecurringMeetings>
            data={data as PersonalInsightRecurringMeetings[]}
            columns={recurringColumns}
            isLoading={isLoading}
            border={false}
            className={styles.dataTable}
            defaultSortConfig={{
              key: sortConfig.key as KeyPath<PersonalInsightRecurringMeetings>,
              direction: sortConfig.direction,
            }}
            useLocalSort={false}
            onSort={onSort}
            noDataMessage="No recurring meetings data available for the selected period."
          />
        );
      default:
        return null;
    }
  };

  const insightActions = (
    <div className={styles.insightActions}>
      <Tabs
        className={styles.insightTabs}
        tabs={insightTabs.map((tab) => ({
          label: tab.label,
          onClick: () => {
            onTypeChange(tab.value as PersonalInsightType);
          },
          isActive: tab.value === type,
        }))}
      />
    </div>
  );

  return (
    <ChartCard className={styles.insights}>
      <div className={styles.insightsTable}>
        <ChartHeader title={insightActions} className={styles.header} />
        <div className={styles.dataTableContainer}>{renderDataTable()}</div>
      </div>
    </ChartCard>
  );
};
