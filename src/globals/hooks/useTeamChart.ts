import { useQuery, useQueryClient } from '@tanstack/react-query';
import { teamChartService } from 'globals/services/teamChartService';
import {
  TeamAnalyticsParams,
  TeamAnalyticsPeriodParams,
} from 'globals/services/teamChartServiceTypes';

export const TEAM_CHART_QUERY_KEYS = {
  teamChart: 'team-chart', // TODO: remove this, its old charts
  timeAndCost: 'team-time-and-cost',
  timeRatio: 'team-time-ratio',
  participants: 'team-participants',
  memberStats: 'team-member-stats',
  KPI: 'team-KPI',
};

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
    Object.values(TEAM_CHART_QUERY_KEYS).forEach((key) => {
      queryClient.invalidateQueries({ queryKey: [key] });
    });

    Object.values(TEAM_CHART_QUERY_KEYS).forEach((key) => {
      queryClient.refetchQueries({
        queryKey: [key],
        force: true,
      });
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
    queryKey: [TEAM_CHART_QUERY_KEYS.KPI, params],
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
    queryKey: [TEAM_CHART_QUERY_KEYS.timeAndCost, params],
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
    queryKey: [TEAM_CHART_QUERY_KEYS.timeRatio, params],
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
    queryKey: [TEAM_CHART_QUERY_KEYS.participants, params],
    queryFn: () => teamChartService.getTeamParticipantsDistribution(params),
    enabled: isParamsValid,
  });
};

export const useTeamMemberActivity = (params: TeamAnalyticsParams) => {
  const isParamsValid = Boolean(
    params.team_id !== undefined &&
      params.team_id !== null &&
      params.start_date &&
      params.end_date &&
      params.insight_type &&
      params.sort_type,
  );

  return useQuery({
    queryKey: [TEAM_CHART_QUERY_KEYS.memberStats, params],
    queryFn: () => teamChartService.getTeamMemberActivity(params),
    enabled: isParamsValid,
  });
};
