import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  PersonalAnalyticsInsightsParams,
  personalChartService,
} from 'globals/services/personalChartService';

export const PERSONAL_CHART_QUERY_KEYS = {
  timeAndCost: 'personal-time-and-cost',
  timeRatio: 'personal-time-ratio',
  participants: 'personal-participants',
  memberStats: 'personal-member-stats',
  KPI: 'personal-KPI',
};

export const usePersonalChartsRefresh = () => {
  const queryClient = useQueryClient();

  const refreshAllPersonalCharts = () => {
    Object.values(PERSONAL_CHART_QUERY_KEYS).forEach((key) => {
      queryClient.invalidateQueries({ queryKey: [key] });
    });

    Object.values(PERSONAL_CHART_QUERY_KEYS).forEach((key) => {
      queryClient.refetchQueries({
        queryKey: [key],
        force: true,
      });
    });
  };

  return { refreshAllPersonalCharts };
};

export const usePersonalKPI = (params: PersonalAnalyticsInsightsParams) => {
  const isParamsValid = Boolean(
    params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date,
  );

  return useQuery({
    queryKey: [PERSONAL_CHART_QUERY_KEYS.KPI, params],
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
    queryKey: [PERSONAL_CHART_QUERY_KEYS.timeAndCost, params],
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
    queryKey: [PERSONAL_CHART_QUERY_KEYS.timeRatio, params],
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
    queryKey: [PERSONAL_CHART_QUERY_KEYS.participants, params],
    queryFn: () =>
      personalChartService.getPersonalParticipantsDistribution(params),
    enabled: isParamsValid,
  });
};

export const usePersonalActivity = (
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
    queryKey: [PERSONAL_CHART_QUERY_KEYS.memberStats, params],
    queryFn: () => personalChartService.getPersonalActivity(params),
    enabled: isParamsValid,
  });
};
