import React, { useMemo } from 'react';
import { Column, DataTable, KeyPath } from 'components/DataTable/DataTable';
import { UserChip } from 'components/features';
import { formatTimeAsMinutes } from 'globals/utils/formatTimeAsMinutes';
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
import { useOrganization } from 'globals/hooks';
import { getCurrencySign } from 'globals/utils/getCurrencySign';
import { SortDirection } from 'components/DataTable/useSortedData';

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
  const isCostActive = costSettingsData?.cost_is_active ?? false;
  const currencySign = getCurrencySign(costSettingsData?.currency ?? 'USD');

  const collaborationColumns: Column<PersonalInsightCollaboration>[] = [
    {
      key: 'member_profile',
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
      key: 'collab_time',
      header: 'Collaboration time',
      align: 'right',
      sortable: true,
      render: (collab_time) => formatTimeAsMinutes(Number(collab_time) * 60),
    },
  ];

  const getRecurringColumns = (
    isCostActive: boolean,
    currencySign: string,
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
                ` • ${formatTimeAsMinutes(
                  Number(recurring.meeting_profile?.duration) * 60,
                )}`}
            </span>
          </div>
        ),
      },
      {
        key: 'total_time',
        header: 'Total time',
        align: 'right',
        sortable: true,
        render: (total_time) => formatTimeAsMinutes(Number(total_time) * 60),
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
        render: (total_cost) =>
          formatCurrency(Number(total_cost), currencySign),
      });
    }

    return columns;
  };

  const recurringColumns = useMemo(() => {
    return getRecurringColumns(isCostActive, currencySign);
  }, [isCostActive, currencySign]);

  const renderDataTable = () => {
    switch (type) {
      case 'collaboration':
        return (
          <DataTable<PersonalInsightCollaboration>
            data={data as PersonalInsightCollaboration[]}
            columns={collaborationColumns}
            isLoading={isLoading}
            border={false}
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
      <ChartHeader title={insightActions} className={styles.insightsHeader} />
      <div className={styles.insightsTable}>{renderDataTable()}</div>
    </ChartCard>
  );
};
