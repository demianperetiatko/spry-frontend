import React, { useMemo } from 'react';
import { Select } from 'components/forms';
import { DataTable, Column } from 'components/DataTable/DataTable';
import {
  TeamInsightType,
  TeamSortType,
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightCollaboration,
  TeamInsightRecurringMeetings,
} from 'globals/services/teamChartServiceTypes';
import { useOrganization } from 'globals/hooks';

import styles from './TeamInsights.module.scss';
import { getCurrencySign } from 'globals/utils/getCurrencySign';
import { ChartCard, ChartHeader } from 'components';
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
  const isCostActive = costSettingsData?.cost_is_active ?? false;
  const currencySign = getCurrencySign(costSettingsData?.currency ?? 'USD');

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

  const columns = useMemo(() => {
    return columnsMap[insightType](isCostActive, currencySign);
  }, [insightType, isCostActive, currencySign]);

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
            columns={columns as Column<TeamInsightAttendees>[]}
            isLoading={isLoading}
            border={false}
          />
        );
      case 'organizers':
        return (
          <DataTable<TeamInsightOrganizers>
            data={sortedData as TeamInsightOrganizers[]}
            columns={columns as Column<TeamInsightOrganizers>[]}
            isLoading={isLoading}
            border={false}
          />
        );
      case 'collaboration':
        return (
          <DataTable<TeamInsightCollaboration>
            data={sortedData as TeamInsightCollaboration[]}
            columns={columns as Column<TeamInsightCollaboration>[]}
            isLoading={isLoading}
            border={false}
          />
        );
      case 'recurringMeetings':
        return (
          <DataTable<TeamInsightRecurringMeetings>
            data={sortedData as TeamInsightRecurringMeetings[]}
            columns={columns as Column<TeamInsightRecurringMeetings>[]}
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
