import { useMemo, useState } from 'react';
import { useContent } from 'globals/hooks/useContent';
import { useSettings, useProfile } from 'globals/hooks';
import {
  DateRangeOption,
  dateRangeOptions,
  getDateParams,
  formatDate,
} from '../../dateRangeHelpers';
import { PeriodOption, periodOptions } from '../../charts/chartHelpers';
import { SelectOptionProps } from 'components/forms';
import { logEvent } from 'globals/utils/amplitude';
import { AMPLITUDE_EVENT_NAMES } from 'globals/constants/amplitudeEvents';
import getDateType from 'globals/utils/getDateType';
import { format } from 'date-fns';

export type TeamSelectOption = SelectOptionProps<number | null>;

interface UseTeamAnalyticsFiltersProps {
  teamsList: any[];
  members: any[];
}

export const useTeamAnalyticsFilters = ({
  teamsList,
  members,
}: UseTeamAnalyticsFiltersProps) => {
  const { getContent } = useContent();
  const { profile } = useProfile();

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useSettings<DateRangeOption>(
    'TEAM_DATE_RANGE',
    dateRangeOptions[0].options[0],
  );
  const [startDate, setStartDate] = useSettings<string | null>(
    'TEAM_START_DATE',
    null,
  );
  const [endDate, setEndDate] = useSettings<string | null>(
    'TEAM_END_DATE',
    null,
  );
  const [timeAndCostChartPeriod, setTimeAndCostChartPeriod] =
    useSettings<PeriodOption>('TEAM_TIME_COST_PERIOD', periodOptions[0]);

  const entireOrganizationOption: TeamSelectOption = useMemo(
    () => ({
      label: getContent('analytics.team.filters.entireOrg'),
      value: null,
    }),
    [getContent],
  );

  const [selectedTeam, setSelectedTeam] = useState<TeamSelectOption | null>(
    entireOrganizationOption,
  );

  const handleDateRangeChange = (newDateRange: DateRangeOption) => {
    if (newDateRange?.value !== 'custom') {
      logEvent(AMPLITUDE_EVENT_NAMES.ANALYTICS_FILTERS_ENGAGED, {
        Type: 'Date',
        'User Cohort': 'Team',
        'Date Type': getDateType(newDateRange),
      });
    }

    if (newDateRange.value === 'custom') {
      setShowDatePicker(true);
      return;
    }

    setDateRange(newDateRange);
  };

  const handleCustomDateApply = (start: Date, end: Date) => {
    setStartDate(start.toISOString());
    setEndDate(end.toISOString());
    setShowDatePicker(false);
    setDateRange({
      label: `${formatDate(start)} - ${formatDate(end)}`,
      value: 'custom',
      type: 'custom',
    });

    logEvent(AMPLITUDE_EVENT_NAMES.ANALYTICS_FILTERS_ENGAGED, {
      Type: 'Date',
      'User Cohort': 'Team',
      'Date Type': getDateType(dateRange, start, end),
    });
  };

  const handleTeamChange = (newTeam: TeamSelectOption | null) => {
    if (newTeam === null) {
      setSelectedTeam(entireOrganizationOption);
    } else {
      setSelectedTeam(newTeam);
    }

    logEvent(AMPLITUDE_EVENT_NAMES.ANALYTICS_FILTERS_ENGAGED, {
      Type: 'User Cohort',
      'User Cohort': 'Team',
      'Date Type': getDateType(dateRange),
    });
  };

  const teamOptions = useMemo(() => {
    const currentMember = members.find((member) => member.id === profile?.id);
    const yourTeams = currentMember?.teams.map((team: any) => ({
      label: team.team_name,
      value: team.team_id,
    }));

    const otherTeams = teamsList
      .filter(
        (team) =>
          !yourTeams?.some((yourTeam: any) => yourTeam.value === team.id),
      )
      .map((team) => ({
        label: team.name,
        value: team.id,
      }));

    const groupedOptions = [
      {
        options: [entireOrganizationOption],
      },
      ...(!!yourTeams?.length
        ? [
            {
              label: getContent('analytics.team.filters.yourTeams'),
              options: yourTeams,
            },
          ]
        : []),
      ...(!!otherTeams.length
        ? [
            {
              label: getContent('analytics.team.filters.otherTeams'),
              options: otherTeams,
            },
          ]
        : []),
    ];

    return groupedOptions;
  }, [members, profile?.id, teamsList, entireOrganizationOption, getContent]);

  const dateParams = useMemo(() => {
    const parsedStartDate = startDate ? new Date(startDate) : null;
    const parsedEndDate = endDate ? new Date(endDate) : null;
    const params = getDateParams(dateRange, parsedStartDate, parsedEndDate);

    const today = new Date();
    return (
      params ?? {
        start_date: format(today, 'yyyy-MM-dd'),
        end_date: format(today, 'yyyy-MM-dd'),
      }
    );
  }, [dateRange, startDate, endDate]);

  return {
    selectedTeam,
    setSelectedTeam,
    dateRange,
    setDateRange,
    startDate,
    endDate,
    showDatePicker,
    setShowDatePicker,
    timeAndCostChartPeriod,
    setTimeAndCostChartPeriod,
    entireOrganizationOption,
    teamOptions,
    dateParams,
    handleDateRangeChange,
    handleCustomDateApply,
    handleTeamChange,
  };
};
