import React from 'react';
import { Button, Select } from 'components/forms';
import { DatePicker } from 'components';
import { RiArrowRightLine } from '@remixicon/react';
import { components, GroupBase, MenuListProps } from 'react-select';
import { useContent } from 'globals/hooks/useContent';
import { useNavigate } from 'react-router-dom';
import { DateRangeOption, dateRangeOptions } from '../../../dateRangeHelpers';
import { TeamSelectOption } from '../../hooks/useTeamAnalyticsFilters';
import styles from '../../AnalyticsPage.module.scss';

interface AnalyticsFiltersProps {
  teamOptions: any[];
  selectedTeam: TeamSelectOption | null;
  onTeamChange: (team: any) => void;
  dateRange: DateRangeOption;
  onDateRangeChange: (dateRange: DateRangeOption) => void;
  showDatePicker: boolean;
  onCustomDateApply: (start: Date, end: Date) => void;
  onDatePickerCancel: () => void;
  startDate: string | null;
  endDate: string | null;
}

export const AnalyticsFilters: React.FC<AnalyticsFiltersProps> = ({
  teamOptions,
  selectedTeam,
  onTeamChange,
  dateRange,
  onDateRangeChange,
  showDatePicker,
  onCustomDateApply,
  onDatePickerCancel,
  startDate,
  endDate,
}) => {
  const { getContent } = useContent();
  const navigate = useNavigate();

  const hasTeams = teamOptions.length > 1;

  const CustomMenuList = (
    props: MenuListProps<TeamSelectOption, false, GroupBase<TeamSelectOption>>,
  ) => (
    <components.MenuList {...props}>
      {props.children}
      {!hasTeams && (
        <div className={styles.organizationSelectEmpty}>
          <span className={styles.organizationSelectEmptyText}>
            {getContent('analytics.team.filters.noTeams')}
          </span>
          <Button
            variant="secondary"
            onClick={() => navigate('/settings/teams')}
            size="small"
            tabIndex={-1}
          >
            {getContent('analytics.team.filters.setUpTeamsBtn')}
            <RiArrowRightLine size={16} />
          </Button>
        </div>
      )}
    </components.MenuList>
  );

  return (
    <div className={styles.filterRow}>
      <div className={styles.teamSelect}>
        <Select<
          number | null,
          TeamSelectOption,
          false,
          GroupBase<TeamSelectOption>
        >
          options={teamOptions}
          value={selectedTeam}
          onChange={onTeamChange}
          isSearchable={false}
          menuPlacement="bottom"
          menuPosition="fixed"
          isClearable={selectedTeam?.value !== null}
          components={{
            MenuList: CustomMenuList as any,
          }}
        />
      </div>
      <div className={styles.datePickerSelect}>
        <Select<any, DateRangeOption, false, GroupBase<DateRangeOption>>
          options={dateRangeOptions}
          value={dateRange}
          onChange={onDateRangeChange as any}
          menuPlacement="bottom"
          menuPosition="fixed"
          formatGroupLabel={() => null}
          isSearchable={false}
          styles={{
            container: (base) => ({
              ...base,
              width: '148px',
            }),
          }}
        />
        {showDatePicker && (
          <div className={styles.datePickerWrapper}>
            <DatePicker
              onApply={onCustomDateApply}
              onCancel={onDatePickerCancel}
              initialStartDate={startDate ? new Date(startDate) : new Date()}
              initialEndDate={endDate ? new Date(endDate) : new Date()}
            />
          </div>
        )}
      </div>
    </div>
  );
};
