import { useQuery, useQueryClient } from '@tanstack/react-query';
import { personalChartService } from 'globals/services/personalChartService';
import {
  PersonalAnalyticsInsightsParams,
  PersonalAnalyticsParams,
} from 'globals/services/personalChartServiceTypes';

const PERSONAL_ANALYTICS_CHART_KEY = 'personalAnalyticsChart';

export const PERSONAL_CHART_QUERY_KEYS = {
  personalTimeAndCost: [PERSONAL_ANALYTICS_CHART_KEY, 'personalTimeAndCost'],
  personalTimeRatio: [PERSONAL_ANALYTICS_CHART_KEY, 'personalTimeRatio'],
  personalParticipants: [PERSONAL_ANALYTICS_CHART_KEY, 'personalParticipants'],
  personalMemberStats: [PERSONAL_ANALYTICS_CHART_KEY, 'personalMemberStats'],
  personalKPI: [PERSONAL_ANALYTICS_CHART_KEY, 'personalKPI'],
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

export const usePersonalTimeRatio = (
  params: PersonalAnalyticsInsightsParams,
) => {
  const isParamsValid = Boolean(
    params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [...PERSONAL_CHART_QUERY_KEYS.personalTimeRatio, params],
    queryFn: () => personalChartService.getPersonalTimeRatio(params),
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

export const usePersonalMemberActivity = (
  params: PersonalAnalyticsInsightsParams,
) => {
  const isParamsValid = Boolean(
    params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date &&
      params.insight_type &&
      params.sort_type,
  );

  return useQuery({
    queryKey: [...PERSONAL_CHART_QUERY_KEYS.personalMemberStats, params],
    queryFn: () => personalChartService.getPersonalActivity(params),
    enabled: isParamsValid,
  });
};

export const usePersonalAnalytics = (
  params: PersonalAnalyticsInsightsParams,
) => {
  const kpiQuery = usePersonalKPI(params);
  const timeAndCostQuery = usePersonalTimeAndCost(params);
  const timeRatioQuery = usePersonalTimeRatio(params);
  const participantsDistributionQuery =
    usePersonalParticipantsDistribution(params);
  const memberActivityQuery = usePersonalMemberActivity(params);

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
