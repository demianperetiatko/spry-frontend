import { useQuery, useQueryClient } from '@tanstack/react-query';
import { mockPersonalProductivityData } from 'globals/services/mockProductivityData';
import { personalChartService } from 'globals/services/personalChartService';
import {
  PersonalAnalyticsInsightsParams,
  PersonalAnalyticsParams,
} from 'globals/services/personalChartServiceTypes';

const PERSONAL_ANALYTICS_CHART_KEY = 'personalAnalyticsChart';

export const PERSONAL_CHART_QUERY_KEYS = {
  personalTimeAndCost: [PERSONAL_ANALYTICS_CHART_KEY, 'personalTimeAndCost'],
  personalParticipants: [PERSONAL_ANALYTICS_CHART_KEY, 'personalParticipants'],
  personalMeetingsByParticipants: [
    PERSONAL_ANALYTICS_CHART_KEY,
    'personalMeetingsByParticipants',
  ],
  personalMemberStats: [PERSONAL_ANALYTICS_CHART_KEY, 'personalMemberStats'],
  personalKPI: [PERSONAL_ANALYTICS_CHART_KEY, 'personalKPI'],
  personalProductivity: [PERSONAL_ANALYTICS_CHART_KEY, 'personalProductivity'],
} as const;

export const usePersonalChartsRefresh = () => {
  const queryClient = useQueryClient();

  const refreshAllPersonalCharts = () => {
    queryClient.refetchQueries({
      queryKey: [PERSONAL_ANALYTICS_CHART_KEY],
      force: true,
    });
  };

  return { refreshAllPersonalCharts };
};

export const usePersonalKPI = (params: PersonalAnalyticsParams) => {
  const isParamsValid = Boolean(
    params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...PERSONAL_CHART_QUERY_KEYS.personalKPI, params],
    queryFn: () => personalChartService.getPersonalKPI(params),
    enabled: isParamsValid,
  });
};

export const usePersonalTimeAndCost = (
  params: PersonalAnalyticsInsightsParams,
) => {
  const isParamsValid = Boolean(
    params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...PERSONAL_CHART_QUERY_KEYS.personalTimeAndCost, params],
    queryFn: () => personalChartService.getPersonalTimeAndCost(params),
    enabled: isParamsValid,
  });
};

export const usePersonalParticipantsDistribution = (
  params: PersonalAnalyticsInsightsParams,
) => {
  const isParamsValid = Boolean(
    params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...PERSONAL_CHART_QUERY_KEYS.personalParticipants, params],
    queryFn: () =>
      personalChartService.getPersonalParticipantsDistribution(params),
    enabled: isParamsValid,
  });
};

export const usePersonalMeetingsByParticipants = (
  params: PersonalAnalyticsInsightsParams,
) => {
  const isParamsValid = Boolean(
    params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [
      ...PERSONAL_CHART_QUERY_KEYS.personalMeetingsByParticipants,
      params,
    ],
    queryFn: () =>
      personalChartService.getPersonalMeetingsByParticipants(params),
    enabled: isParamsValid,
  });
};

export const usePersonalMemberActivity = (
  params: PersonalAnalyticsInsightsParams,
) => {
  const isParamsValid = Boolean(
    params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date &&
      params.type &&
      params.sort_by &&
      params.sort_order,
  );

  return useQuery({
    queryKey: [...PERSONAL_CHART_QUERY_KEYS.personalMemberStats, params],
    queryFn: () => personalChartService.getPersonalActivity(params),
    enabled: isParamsValid,
  });
};

export const usePersonalProductivity = (params: PersonalAnalyticsParams) => {
  const isParamsValid = Boolean(
    params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...PERSONAL_CHART_QUERY_KEYS.personalProductivity, params],
    queryFn: () => personalChartService.getPersonalProductivity(params),
    enabled: isParamsValid,
  });
};
