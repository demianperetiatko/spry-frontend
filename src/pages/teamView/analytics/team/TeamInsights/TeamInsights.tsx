import React, { useMemo } from 'react';
import { DataTable, Column, KeyPath } from 'components/DataTable/DataTable';
import {
  TeamInsightType,
  TeamInsightAttendee,
  TeamInsightOrganizer,
  TeamInsightCollaboration,
  TeamInsightRecurringMeetings,
} from 'globals/services/teamChartServiceTypes';
import { useOrganization, usePermissions, useProfile } from 'globals/hooks';
import { PERMISSIONS } from 'globals/constants/permissions';

import styles from './TeamInsights.module.scss';

import { ChartCard, ChartHeader } from 'components';
import { columnsMap } from './TeamInsightsColumns';
import { Tabs } from 'components/navigation';
import { SortDirection } from 'components/DataTable/useSortedData';
import {
  formatYouTeamInsightCollaboration,
  formatYouTeamInsightMembers,
} from 'globals/utils/formatYouTitle';

type TeamInsightsProps = {
  data:
    | TeamInsightAttendee[]
    | TeamInsightOrganizer[]
    | TeamInsightCollaboration[]
    | TeamInsightRecurringMeetings[];
  insightType: TeamInsightType;
  setInsightType: (type: TeamInsightType) => void;
  sortConfig: {
    key:
      | KeyPath<TeamInsightAttendee>
      | KeyPath<TeamInsightOrganizer>
      | KeyPath<TeamInsightCollaboration>
      | KeyPath<TeamInsightRecurringMeetings>;
    direction: SortDirection;
  };
  onSort: (
    key:
      | KeyPath<TeamInsightAttendee>
      | KeyPath<TeamInsightOrganizer>
      | KeyPath<TeamInsightCollaboration>
      | KeyPath<TeamInsightRecurringMeetings>,
    direction: SortDirection,
  ) => void;
  isLoading: boolean;
  customNoData?: {
    render: React.ReactNode;
    tab: TeamInsightType;
  };
};

const insightTabs = [
  { label: 'Attendees', value: 'attendees' },
  { label: 'Organizers', value: 'organizers' },
  { label: 'Teams collaboration', value: 'teams_collab' },
  { label: 'Recurring meetings', value: 'recurring_meetings' },
];

export const TeamInsights = ({
  data,
  insightType,
  setInsightType,
  sortConfig,
  onSort,
  isLoading,
  customNoData,
}: TeamInsightsProps): JSX.Element => {
  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;
  const { hasPermission } = usePermissions();
  const { profile } = useProfile();
  const isCostActive =
    (costSettingsData?.cost_is_active ?? false) &&
    hasPermission(PERMISSIONS.FINANCE_VIEW);
  const currency = costSettingsData?.currency ?? 'USD';

  const columns = useMemo(() => {
    return columnsMap[insightType](isCostActive, currency);
  }, [insightType, isCostActive, currency]);

  const renderDataTable = () => {
    if (customNoData && customNoData.tab === insightType) {
      return customNoData.render;
    }

    console.log(data, 'dara');

    switch (insightType) {
      case 'attendees':
        return (
          <DataTable<TeamInsightAttendee>
            data={formatYouTeamInsightMembers(
              profile?.id,
              data as TeamInsightAttendee[],
            )}
            columns={columns as Column<TeamInsightAttendee>[]}
            isLoading={isLoading}
            border={false}
            className={styles.dataTable}
            defaultSortConfig={{
              key: sortConfig.key as KeyPath<TeamInsightAttendee>,
              direction: sortConfig.direction,
            }}
            useLocalSort={false}
            onSort={onSort}
          />
        );
      case 'organizers':
        return (
          <DataTable<TeamInsightOrganizer>
            data={formatYouTeamInsightMembers(
              profile?.id,
              data as TeamInsightOrganizer[],
            )}
            columns={columns as Column<TeamInsightOrganizer>[]}
            isLoading={isLoading}
            border={false}
            className={styles.dataTable}
            defaultSortConfig={{
              key: sortConfig.key as KeyPath<TeamInsightOrganizer>,
              direction: sortConfig.direction,
            }}
            useLocalSort={false}
            onSort={onSort}
          />
        );
      case 'teams_collab':
        return (
          <DataTable<TeamInsightCollaboration>
            data={formatYouTeamInsightCollaboration(
              profile?.id,
              data as TeamInsightCollaboration[],
            )}
            columns={columns as Column<TeamInsightCollaboration>[]}
            isLoading={isLoading}
            border={false}
            className={styles.dataTable}
            defaultSortConfig={{
              key: sortConfig.key as KeyPath<TeamInsightCollaboration>,
              direction: sortConfig.direction,
            }}
            useLocalSort={false}
            onSort={onSort}
          />
        );
      case 'recurring_meetings':
        return (
          <DataTable<TeamInsightRecurringMeetings>
            data={data as TeamInsightRecurringMeetings[]}
            columns={columns as Column<TeamInsightRecurringMeetings>[]}
            isLoading={isLoading}
            border={false}
            className={styles.dataTable}
            defaultSortConfig={{
              key: sortConfig.key as KeyPath<TeamInsightRecurringMeetings>,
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
        tabs={insightTabs.map((tab) => ({
          label: tab.label,
          onClick: () => {
            setInsightType(tab.value as TeamInsightType);
          },
          isActive: tab.value === insightType,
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
