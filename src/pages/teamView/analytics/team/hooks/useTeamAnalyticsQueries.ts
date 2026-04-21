import {
  useTeamKPI,
  useTeamTimeAndCost,
  useTeamParticipantsDistribution,
  useTeamMeetingsByParticipants,
  useTeamMemberActivity,
  useTeamProductivity,
  useTeamChartsRefresh,
} from 'globals/hooks/useTeamChart';
import { useUpdatingToastSequentially } from 'globals/hooks/useUpdatingToastSequentially';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import {
  TeamAnalyticsInsightsParams,
  TeamInsightType,
  TeamProductivityParams,
} from 'globals/services/teamChartServiceTypes';
import { SortDirection } from 'components/DataTable/useSortedData';

interface UseTeamAnalyticsQueriesProps {
  teamId: number | null | undefined;
  dateParams: { start_date: string; end_date: string };
  activeChartTab: 'time' | 'cost';
  orgViewType: TeamProductivityParams['list_type'];
  productivitySortBy: {
    sort_by: TeamProductivityParams['sort_by'];
    sort_order: TeamProductivityParams['sort_order'];
  };
  insightType: TeamInsightType;
  sortConfig: {
    key: TeamAnalyticsInsightsParams['sort_by'];
    direction: Exclude<SortDirection, null>;
  };
}

export const useTeamAnalyticsQueries = ({
  teamId,
  dateParams,
  activeChartTab,
  orgViewType,
  productivitySortBy,
  insightType,
  sortConfig,
}: UseTeamAnalyticsQueriesProps) => {
  const { teamsListQuery } = useTeamsList();
  const { refreshAllTeamCharts } = useTeamChartsRefresh();

  const teamKpiQuery = useTeamKPI({
    team_id: teamId,
    ...dateParams,
  });

  const timeAndCostQuery = useTeamTimeAndCost({
    team_id: teamId,
    type: activeChartTab === 'time' ? 'time' : 'cost',
    ...dateParams,
  });

  const teamProductivityQuery = useTeamProductivity({
    team_id: teamId,
    list_type: orgViewType,
    sort_by: productivitySortBy.sort_by,
    sort_order: productivitySortBy.sort_order,
    ...dateParams,
  });

  const teamParticipantsDistributionQuery = useTeamParticipantsDistribution({
    team_id: teamId,
    ...dateParams,
  });

  const teamMeetingsByParticipantsQuery = useTeamMeetingsByParticipants({
    team_id: teamId,
    ...dateParams,
  });

  const teamActivityQuery = useTeamMemberActivity({
    team_id: teamId,
    table_type: insightType,
    sort_by: sortConfig.key,
    sort_order: sortConfig.direction,
    ...dateParams,
  });

  const isFetching = [
    teamsListQuery.isFetching && !teamsListQuery.isLoading,
    teamKpiQuery.isFetching,
    timeAndCostQuery.isFetching,
    teamParticipantsDistributionQuery.isFetching,
    teamActivityQuery.isFetching,
    teamProductivityQuery.isFetching,
  ].some(Boolean);

  const { showToasts } = useUpdatingToastSequentially(!isFetching);

  const handleRefresh = () => {
    showToasts();
    teamsListQuery.refetch();
    refreshAllTeamCharts();
  };

  return {
    teamKpiQuery,
    timeAndCostQuery,
    teamProductivityQuery,
    teamParticipantsDistributionQuery,
    teamMeetingsByParticipantsQuery,
    teamActivityQuery,
    isFetching,
    handleRefresh,
  };
};
