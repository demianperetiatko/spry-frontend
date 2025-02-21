import { useQuery } from '@tanstack/react-query';
import { teamsService, TeamChartParams } from 'globals/services/teamsService';

export const TEAM_CHART_QUERY_KEY = 'team-chart';

export const useTeamChart = (params: TeamChartParams) => {
  const isParamsValid = params?.start_date && params?.end_date && params?.type;

  return useQuery({
    queryKey: [TEAM_CHART_QUERY_KEY, params],
    queryFn: () => teamsService.getTeamChartData(params),
    enabled: Boolean(isParamsValid),
  });
};

export default useTeamChart;
