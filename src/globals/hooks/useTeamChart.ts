import { useQuery, useQueryClient } from '@tanstack/react-query';
import { teamChartService } from 'globals/services/teamChartService';
import {
  TeamAnalyticsInsightsParams,
  TeamAnalyticsParams,
  TeamAnalyticsPeriodParams,
} from 'globals/services/teamChartServiceTypes';

const TEAM_ANALYTICS_CHART_KEY = 'teamAnalyticsChart';

export const TEAM_CHART_QUERY_KEYS = {
  teamChart: ['deprecatedTeamChart'],
  timeAndCost: [TEAM_ANALYTICS_CHART_KEY, 'teamTimeAndCost'],
  timeRatio: [TEAM_ANALYTICS_CHART_KEY, 'teamTimeRatio'],
  participantsDistribution: [
    TEAM_ANALYTICS_CHART_KEY,
    'teamParticipantsDistribution',
  ],
  memberActivity: [TEAM_ANALYTICS_CHART_KEY, 'teamMemberActivity'],
  KPI: [TEAM_ANALYTICS_CHART_KEY, 'teamKPI'],
} as const;

export const useTeamChart = (
  params: TeamAnalyticsPeriodParams & { type: string },
) => {
  const isParamsValid = Boolean(params.start_date && params.end_date);

  return useQuery({
    queryKey: [TEAM_CHART_QUERY_KEYS.teamChart, params],
    queryFn: () => teamChartService.getTeamChartData(params),
    enabled: isParamsValid,
  });
};

export const useTeamChartsRefresh = () => {
  const queryClient = useQueryClient();

  const refreshAllTeamCharts = () => {
    queryClient.refetchQueries({
      queryKey: [TEAM_ANALYTICS_CHART_KEY],
      force: true,
    });
  };

  return { refreshAllTeamCharts };
};

export const useTeamKPI = (params: TeamAnalyticsParams) => {
  const isParamsValid = Boolean(
    params.team_id !== undefined &&
      params.team_id !== null &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.KPI, params],
    queryFn: () => teamChartService.getTeamKPI(params),
    enabled: isParamsValid,
  });
};

export const useTeamTimeAndCost = (params: TeamAnalyticsParams) => {
  const isParamsValid = Boolean(
    params.team_id !== undefined &&
      params.team_id !== null &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.timeAndCost, params],
    queryFn: () => teamChartService.getTeamTimeAndCost(params),
    enabled: isParamsValid,
  });
};

export const useTeamTimeRatio = (params: TeamAnalyticsParams) => {
  const isParamsValid = Boolean(
    params.team_id !== undefined &&
      params.team_id !== null &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.timeRatio, params],
    queryFn: () => teamChartService.getTeamTimeRatio(params),
    enabled: isParamsValid,
  });
};

export const useTeamParticipantsDistribution = (
  params: TeamAnalyticsParams,
) => {
  const isParamsValid = Boolean(
    params.team_id !== undefined &&
      params.team_id !== null &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.participantsDistribution, params],
    queryFn: () => teamChartService.getTeamParticipantsDistribution(params),
    enabled: isParamsValid,
  });
};

export const useTeamMemberActivity = (params: TeamAnalyticsInsightsParams) => {
  const isParamsValid = Boolean(
    params.team_id !== undefined &&
      params.team_id !== null &&
      params.start_date &&
      params.end_date &&
      params.insight_type &&
      params.sort_type,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.memberActivity, params],
    queryFn: () => teamChartService.getTeamMemberActivity(params),
    enabled: isParamsValid,
  });
};

export const useTeamAnalytics = (params: TeamAnalyticsInsightsParams) => {
  const kpiQuery = useTeamKPI(params);
  const timeAndCostQuery = useTeamTimeAndCost(params);
  const timeRatioQuery = useTeamTimeRatio(params);
  const participantsDistributionQuery = useTeamParticipantsDistribution(params);
  const memberActivityQuery = useTeamMemberActivity(params);

  return {
    kpiQuery,
    timeAndCostQuery,
    timeRatioQuery,
    participantsDistributionQuery,
    memberActivityQuery,
    isFetching: [
      kpiQuery.isFetching,
      timeAndCostQuery.isFetching,
      timeRatioQuery.isFetching,
      participantsDistributionQuery.isFetching,
      memberActivityQuery.isFetching,
    ].some(Boolean),
  };
};
