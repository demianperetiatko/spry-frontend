import { useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_STALE_TIME } from 'globals/constants';
import { teamChartService } from 'globals/services/teamChartService';
import {
  TeamAnalyticsInsightsParams,
  TeamAnalyticsParams,
  TeamAnalyticsPeriodParams,
  TeamAnalyticsTimeAndCostParams,
  TeamProductivityParams,
} from 'globals/services/teamChartServiceTypes';
import { useSelectedOrganizationId } from './useSelectedOrganizationId';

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
    });
  };

  return { refreshAllTeamCharts };
};

export const useTeamKPI = (params: TeamAnalyticsParams) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    params.start_date && params.end_date && organizationId,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.KPI, params, organizationId],
    queryFn: () => teamChartService.getTeamKPI(params, organizationId),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const useTeamTimeAndCost = (params: TeamAnalyticsTimeAndCostParams) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    params.start_date && params.end_date && params.type && organizationId,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.timeAndCost, params, organizationId],
    queryFn: () => teamChartService.getTeamTimeAndCost(params, organizationId),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const useTeamParticipantsDistribution = (
  params: TeamAnalyticsParams,
) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    params.start_date && params.end_date && organizationId,
  );
  return useQuery({
    queryKey: [
      ...TEAM_CHART_QUERY_KEYS.teamParticipants,
      params,
      organizationId,
    ],
    queryFn: () =>
      teamChartService.getTeamParticipantsDistribution(params, organizationId),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const useTeamMeetingsByParticipants = (params: TeamAnalyticsParams) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    params.start_date && params.end_date && organizationId,
  );

  return useQuery({
    queryKey: [
      ...TEAM_CHART_QUERY_KEYS.teamMeetingsByParticipants,
      params,
      organizationId,
    ],
    queryFn: () =>
      teamChartService.getTeamMeetingsByParticipants(params, organizationId),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const useTeamMemberActivity = (params: TeamAnalyticsInsightsParams) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    params.start_date &&
      params.end_date &&
      params.table_type &&
      params.sort_by &&
      params.sort_order &&
      organizationId,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.memberActivity, params, organizationId],
    queryFn: () =>
      teamChartService.getTeamMemberActivity(params, organizationId),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const useTeamProductivity = (
  params: TeamAnalyticsParams & TeamProductivityParams,
) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isListTypeValid = Boolean(
    (params.list_type === 'teams' && params.team_id !== undefined) ||
      params.list_type === 'members',
  );
  const isParamsValid = Boolean(
    params.start_date &&
      params.end_date &&
      isListTypeValid &&
      params.sort_by &&
      params.sort_order &&
      organizationId,
  );

  return useQuery({
    queryKey: [...TEAM_CHART_QUERY_KEYS.productivity, params, organizationId],
    queryFn: () => teamChartService.getTeamProductivity(params, organizationId),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};
