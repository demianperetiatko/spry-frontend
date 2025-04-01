import React, { useMemo } from 'react';
import { Select, SelectSingleValue } from 'components/forms';
import { Column, DataTable } from 'components/DataTable/DataTable';
import { UserChip } from 'components/features';
import { formatTimeAsMinutes } from 'globals/utils/formatTimeAsMinutes';
import { ChartCard, ChartHeader } from 'components';
import {
  PersonalInsightCollaboration,
  PersonalSortType,
  PersonalInsightType,
} from 'globals/services/personalChartServiceTypes';

import styles from './PersonalInsights.module.scss';

type PersonalInsightsProps = {
  data: PersonalInsightCollaboration[];
  insightType: PersonalInsightType;
  setInsightType: (type: PersonalInsightType) => void;
  sortType: PersonalSortType;
  setSortType: (type: PersonalSortType) => void;
  title?: string;
  isLoading: boolean;
};

const getSortOptions = (insightType: PersonalInsightType) => {
  return [
    { label: 'Most active', value: 'mostActive' },
    { label: 'Least active', value: 'leastActive' },
  ];
};

export const PersonalInsights = ({
  title,
  data,
  insightType,
  setInsightType,
  sortType,
  setSortType,
  isLoading,
}: PersonalInsightsProps): JSX.Element => {
  const sortOptions = useMemo(() => getSortOptions(insightType), [insightType]);

  //remove after sort on backend
  const sortedData = useMemo(() => {
    if (!data) {
      return [];
    }

    const sortedData = [...data];

    const sortFieldMap: Record<
      PersonalInsightType,
      Record<PersonalSortType, keyof PersonalInsightCollaboration>
    > = {
      collaboration: {
        mostActive: 'collaboration_time',
        leastActive: 'collaboration_time',
      },
    };

    let sortField: keyof PersonalInsightCollaboration;
    sortField = sortFieldMap[insightType][sortType];

    const isAscending = ['leastActive', 'leastTimeSpent'].includes(sortType);

    return sortedData.sort((a, b) => {
      const valueA = Number(a[sortField]) || 0;
      const valueB = Number(b[sortField]) || 0;

      return isAscending ? valueA - valueB : valueB - valueA;
    });
  }, [data, insightType, sortType]);

  const collaborationColumns: Column<PersonalInsightCollaboration>[] = [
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
      key: 'collaboration_time',
      header: 'Collaboration time',
      align: 'right',
      render: (collaboration_time) =>
        formatTimeAsMinutes(Number(collaboration_time)),
    },
  ];

  const handleSortTypeChange = (
    selected: SelectSingleValue<PersonalSortType>,
  ) => {
    if (selected) {
      setSortType(selected.value);
    }
  };

  return (
    <ChartCard className={styles.insights}>
      <ChartHeader
        title={title}
        actions={
          <Select
            options={sortOptions}
            value={sortOptions.find((opt) => opt.value === sortType)}
            onChange={handleSortTypeChange}
            menuPlacement="bottom"
            menuPosition="fixed"
          />
        }
        className={styles.insightsHeader}
      />
      <div className={styles.insightsTable}>
        <DataTable<PersonalInsightCollaboration>
          data={sortedData as PersonalInsightCollaboration[]}
          columns={collaborationColumns}
          isLoading={isLoading}
          border={false}
        />
      </div>
    </ChartCard>
  );
};
