import React, { useMemo } from 'react';
import { Select } from 'components/forms';
import { DataTable, Column } from 'components/DataTable/DataTable';
import { useTeamMemberActivity } from 'globals/hooks/useTeamChart';
import {
  InsightType,
  SortType,
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightCollaboration,
  TeamInsightRecurringMeetings,
} from 'globals/services/teamChartServiceTypes';
import { useOrganization } from 'globals/hooks';

import styles from './TeamInsights.module.scss';
import { getCurrencySign } from 'globals/utils/getCurrencySign';
import { ChartCard } from 'components/ChartCard/ChartCard';
import { ChartHeader } from 'components/ChartHeader/ChartHeader';
import { columnsMap } from './TeamInsightsColumns';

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
  const isCostActive = costSettingsData?.cost_is_active ?? false;
  const currencySign = getCurrencySign(costSettingsData?.currency ?? 'USD');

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

  const columns = useMemo(() => {
    return columnsMap[insightType](isCostActive, currencySign);
  }, [insightType, isCostActive, currencySign]);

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
            columns={columns as Column<TeamInsightAttendees>[]}
            isLoading={memberActivityQuery.isPending}
            border={false}
          />
        );
      case 'organizers':
        return (
          <DataTable<TeamInsightOrganizers>
            data={sortedData as TeamInsightOrganizers[]}
            columns={columns as Column<TeamInsightOrganizers>[]}
            isLoading={memberActivityQuery.isPending}
            border={false}
          />
        );
      case 'collaboration':
        return (
          <DataTable<TeamInsightCollaboration>
            data={sortedData as TeamInsightCollaboration[]}
            columns={columns as Column<TeamInsightCollaboration>[]}
            isLoading={memberActivityQuery.isPending}
            border={false}
          />
        );
      case 'recurringMeetings':
        return (
          <DataTable<TeamInsightRecurringMeetings>
            data={sortedData as TeamInsightRecurringMeetings[]}
            columns={columns as Column<TeamInsightRecurringMeetings>[]}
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
