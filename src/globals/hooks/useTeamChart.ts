import { useQuery, useQueryClient } from '@tanstack/react-query';
import { mockProductivityData } from 'globals/services/mockProductivityData';
import { teamChartService } from 'globals/services/teamChartService';
import {
  TeamAnalyticsInsightsParams,
  TeamAnalyticsParams,
  TeamAnalyticsPeriodParams,
  TeamAnalyticsTimeAndCostParams,
} from 'globals/services/teamChartServiceTypes';

const TEAM_ANALYTICS_CHART_KEY = 'teamAnalyticsChart';

export const TEAM_CHART_QUERY_KEYS = {
  teamChart: ['deprecatedTeamChart'],
  timeAndCost: [TEAM_ANALYTICS_CHART_KEY, 'teamTimeAndCost'],
  timeRatio: [TEAM_ANALYTICS_CHART_KEY, 'teamTimeRatio'],
  teamParticipants: [TEAM_ANALYTICS_CHART_KEY, 'teamParticipants'],
  teamMeetingsByParticipants: [
    TEAM_ANALYTICS_CHART_KEY,
    'teamMeetingsByParticipants',
  ],
  memberActivity: [TEAM_ANALYTICS_CHART_KEY, 'teamMemberActivity'],
  KPI: [TEAM_ANALYTICS_CHART_KEY, 'teamKPI'],
  productivity: [TEAM_ANALYTICS_CHART_KEY, 'teamProductivity'],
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

export const useTeamTimeAndCost = (params: TeamAnalyticsTimeAndCostParams) => {
  const isParamsValid = Boolean(
    params.team_id !== undefined &&
      params.team_id !== null &&
      params.start_date &&
      params.end_date &&
      params.type,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.timeAndCost, params],
    queryFn: () => teamChartService.getTeamTimeAndCost(params),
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
    queryKey: [...TEAM_CHART_QUERY_KEYS.teamParticipants, params],
    queryFn: () => teamChartService.getTeamParticipantsDistribution(params),
    enabled: isParamsValid,
  });
};

export const useTeamMeetingsByParticipants = (params: TeamAnalyticsParams) => {
  const isParamsValid = Boolean(
    params.team_id !== null &&
      params.team_id !== undefined &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.teamMeetingsByParticipants, params],
    queryFn: () => teamChartService.getTeamMeetingsByParticipants(params),
    enabled: isParamsValid,
  });
};

export const useTeamMemberActivity = (params: TeamAnalyticsInsightsParams) => {
  const isParamsValid = Boolean(
    params.team_id !== undefined &&
      params.team_id !== null &&
      params.start_date &&
      params.end_date &&
      params.type &&
      params.sort_by &&
      params.sort_order,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.memberActivity, params],
    queryFn: () => teamChartService.getTeamMemberActivity(params),
    enabled: isParamsValid,
  });
};

export const useTeamProductivity = (params: TeamAnalyticsParams) => {
  const isParamsValid = Boolean(
    params.team_id !== undefined &&
      params.team_id !== null &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.productivity, params],
    queryFn: () => mockProductivityData,
    enabled: isParamsValid,
  });
};
